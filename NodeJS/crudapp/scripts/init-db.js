// Este script prepara el entorno local y el esquema de SQL Server, como una tarea de administración de Django.
// Cumple parte de la finalidad de migrate, pero ejecuta SQL explícito y no implementa migraciones versionadas.

// Importa fs, el módulo integrado de Node.js que permite leer y escribir archivos.
const fs = require('node:fs');
// Importa path para formar rutas compatibles con el sistema operativo.
const path = require('node:path');
// Importa el generador criptográfico de bytes aleatorios con el que se creará el secreto de sesión.
const { randomBytes } = require('node:crypto');
// Importa la carpeta del proyecto, la ruta de .env y el lector de configuración, comparable al acceso a settings.
const { root, envPath, getConfig } = require('../src/config');
// Importa los tipos SQL y la función que permite abrir una base concreta.
const { sql, openDatabase } = require('../src/database');

// Declara la preparación síncrona de .env; se ejecutará antes de leer la configuración para conectarse.
function prepareEnvironment() {
  // Comprueba si todavía no existe el archivo local de variables de entorno.
  if (!fs.existsSync(envPath)) {
    // Lee la plantilla .env.example como texto UTF-8 usando una ruta construida desde la raíz del proyecto.
    const example = fs.readFileSync(path.join(root, '.env.example'), 'utf8');
    // Copia la plantilla con un secreto de 48 bytes aleatorios en hexadecimal; el modo wx evita sobrescribir un archivo existente.
    fs.writeFileSync(envPath, example.replace(/^SESSION_SECRET=.*$/m, `SESSION_SECRET=${randomBytes(48).toString('hex')}`), { flag: 'wx' });
    // Informa que se creó .env sin mostrar el secreto generado.
    console.log('Archivo .env creado con un secreto de sesión aleatorio.');
  // Si .env ya existía, continúa por la rama que comprobará su secreto actual.
  } else {
    // Lee el archivo existente como texto UTF-8 para conservar el resto de su configuración.
    const current = fs.readFileSync(envPath, 'utf8');
    // Busca la línea SESSION_SECRET con una expresión regular; m permite reconocer el inicio de cada línea del archivo.
    const existing = current.match(/^SESSION_SECRET=([^\r\n]*)/m);
    // Extrae el valor encontrado, quita espacios y retira comillas envolventes si las hay; ?. permite que no exista la coincidencia.
    const secret = existing?.[1].trim().replace(/^(["'])(.*)\1$/, '$2');
    // Detecta un secreto ausente o de menos de 32 caracteres que debe reemplazarse.
    if (!secret || secret.length < 32) {
      // Prepara una nueva línea SESSION_SECRET con 48 bytes criptográficos convertidos a texto hexadecimal.
      const line = `SESSION_SECRET=${randomBytes(48).toString('hex')}`;
      // Empieza a escribir el contenido actualizado; el operador ternario de las líneas siguientes decide cómo incorporarlo.
      fs.writeFileSync(envPath, existing
        // Si ya había una línea SESSION_SECRET, sustituye únicamente esa línea por la nueva.
        ? current.replace(/^SESSION_SECRET=[^\r\n]*/m, line)
        // Si no la había, agrega la nueva línea al final y mantiene un salto de línea de cierre.
        : `${current.trimEnd()}\n${line}\n`);
      // Informa que se generó un secreto válido sin exponer su contenido.
      console.log('Se generó el secreto de sesión que faltaba o era demasiado corto.');
    // Termina la condición que reemplaza un secreto ausente o demasiado corto.
    }
  // Termina la rama que procesa un archivo .env preexistente.
  }
// Termina la función de preparación del entorno.
}

// Declara la tarea asíncrona de inicialización, similar a la función principal de un management command de Django.
async function initialize() {
  // Asegura primero que exista un archivo .env con un secreto de sesión válido.
  prepareEnvironment();
  // Lee los nombres de servidor y base, junto con las demás opciones de conexión.
  const config = getConfig();
  // Abre master, la base del sistema desde la cual se puede crear la base de la aplicación si la cuenta tiene permisos.
  const master = await openDatabase('master');
  // Abre un bloque protegido para garantizar después el cierre de la conexión con master.
  try {
    // Envía el nombre como parámetro NVARCHAR(128) y ejecuta un bloque SQL para crear la base solo cuando haga falta.
    // IF DB_ID(@databaseName) IS NULL comprueba si el nombre todavía no corresponde a una base existente.
    // BEGIN abre el bloque condicional del lenguaje SQL Server.
    // DECLARE construye CREATE DATABASE; QUOTENAME protege el nombre porque un identificador no se inserta como un parámetro de datos.
    // EXEC sys.sp_executesql ejecuta la sentencia de creación que acaba de construirse.
    // END cierra el condicional SQL; la línea final con el acento grave cierra la cadena JavaScript.
    await master.request().input('databaseName', sql.NVarChar(128), config.database).query(`
      IF DB_ID(@databaseName) IS NULL
      BEGIN
        DECLARE @statement NVARCHAR(MAX) = N'CREATE DATABASE ' + QUOTENAME(@databaseName);
        EXEC sys.sp_executesql @statement;
      END;
    `);
  // Cierra el intento y entra en finally, que se ejecuta tanto si el SQL tuvo éxito como si falló.
  } finally {
    // Espera el cierre del pool abierto contra master para liberar sus recursos.
    await master.close();
  // Termina el bloque de cierre obligatorio de master.
  }
  // Conecta ahora con la base específica de la aplicación, que ya debería existir.
  const database = await openDatabase(config.database);
  // Abre otro bloque protegido para cerrar también esta conexión al terminar.
  try {
    // Lee database/schema.sql como UTF-8 y ejecuta su contenido como un lote SQL; este archivo define el esquema inicial.
    await database.request().batch(fs.readFileSync(path.join(root, 'database', 'schema.sql'), 'utf8'));
    // Comprueba que existen las columnas necesarias con SELECT TOP (0), que valida la consulta sin devolver filas de usuarios.
    await database.request().query('SELECT TOP (0) id, usuario, password_hash FROM dbo.Usuarios');
    // Muestra los nombres de base y servidor para confirmar qué entorno quedó preparado.
    console.log(`Base ${config.database} y tabla dbo.Usuarios listas en ${config.server}.`);
    // Indica el siguiente comando para iniciar la aplicación; este mensaje no ejecuta ese comando.
    console.log('Puedes ejecutar npm start.');
  // Entra en finally para cerrar la conexión incluso si falló la preparación del esquema.
  } finally {
    // Espera el cierre del pool de la base de la aplicación.
    await database.close();
  // Termina el cierre obligatorio de la conexión.
  }
// Termina la tarea principal de inicialización.
}

// Ejecuta la tarea y conecta catch a su promesa para manejar cualquier error que se propague.
initialize().catch(error => {
  // Muestra en la salida de errores la causa por la que no pudo prepararse la base.
  console.error('No se pudo preparar la base de datos:', error.message);
  // Añade una orientación concreta sobre los requisitos locales que deben revisarse.
  console.error('Comprueba el servicio SQLEXPRESS, el controlador ODBC y los permisos de tu cuenta de Windows.');
  // Marca el resultado del proceso como fallido para que la terminal o npm reconozcan que el comando no terminó correctamente.
  process.exitCode = 1;
// Cierra el manejador del error de inicialización.
});
