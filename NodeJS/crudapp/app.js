// Punto de entrada: conecta la base y arranca HTTP; se ejecuta con «node app.js».
// En Django, parte de este arranque suele quedar a cargo de manage.py runserver.

// require carga un módulo CommonJS; { getConfig } extrae esa función de sus exportaciones, parecido a un from ... import de Python.
const { getConfig } = require('./src/config');
// Importa las funciones para obtener y cerrar el grupo de conexiones reutilizables a SQL Server.
const { getPool, closePool } = require('./src/database');
// Importa la función que construye Express con sus rutas y middleware; todavía no abre un puerto.
const { createApp } = require('./src/app');

// Declara una función asíncrona: devuelve una Promise y permite usar await, de forma parecida a async def en Python.
async function start() {
  // Lee la configuración y guarda el objeto devuelto en una variable que no se reasigna (const).
  const config = getConfig();
  // Construye la aplicación y le pasa el secreto que firma la cookie de sesión, de función similar a SECRET_KEY en Django.
  const app = createApp({ sessionSecret: config.sessionSecret });
  // Inicia un bloque que permite capturar errores de conexión o de las operaciones esperadas con await.
  try {
    // Espera el pool de SQL Server antes de servir peticiones; await pausa esta función mientras la conexión se completa.
    const pool = await getPool();
    // Ejecuta una consulta sin devolver filas para comprobar que existen la tabla y las columnas que necesita la aplicación.
    await pool.request().query('SELECT TOP (0) id, usuario, password_hash FROM dbo.Usuarios');
    // Abre el servidor HTTP en el host y puerto configurados; la función flecha se ejecuta cuando comienza a escuchar.
    const server = app.listen(config.port, config.host, () => {
      // Muestra la dirección local; los acentos graves permiten interpolar expresiones con ${...}, parecido a una f-string.
      console.log(`CRUD APP NODE JS: http://${config.host}:${config.port}`);
      // Informa la instancia y la base conectadas sin imprimir secretos de sesión ni contraseñas.
      console.log(`SQL Server: ${config.server} | Base de datos: ${config.database}`);
    // Cierra el callback de inicio y la llamada a app.listen; server conserva el servidor devuelto por esa llamada.
    });
    // Registra un callback para errores del servidor, como EADDRINUSE si el puerto ya está ocupado.
    server.on('error', async error => {
      // Escribe el código del error en la salida de errores de la terminal.
      console.error('No se pudo abrir el servidor:', error.code);
      // Libera las conexiones a la base porque el servidor no pudo funcionar.
      await closePool();
      // Marca la ejecución como fallida; 1 se usará como código de salida cuando el proceso termine.
      process.exitCode = 1;
    // Termina el manejador del evento de error.
    });
    // Define cómo apagar: server.close deja de aceptar conexiones y ejecuta el callback cuando finaliza el cierre.
    const stop = () => server.close(async () => {
      // Espera a que se liberen las conexiones de SQL Server antes de terminar Node.js.
      await closePool();
      // Finaliza el proceso con código 0, que indica una salida correcta.
      process.exit(0);
    // Cierra el callback y la expresión que define la función stop.
    });
    // Ejecuta stop una sola vez al recibir SIGINT, la señal que normalmente envía Ctrl+C.
    process.once('SIGINT', stop);
    // Ejecuta el mismo cierre ordenado si el entorno envía SIGTERM.
    process.once('SIGTERM', stop);
    // Devuelve el servidor a quien invoque start; al ser async, lo entrega dentro de una Promise.
    return server;
  // Captura una excepción del bloque try o el rechazo de una operación esperada con await.
  } catch (error) {
    // Intenta liberar el pool; si ese cierre también falla, el callback vacío evita ocultar el error original.
    await closePool().catch(() => {});
    // Propaga el error original para que el código que llamó a start pueda informar el fallo.
    throw error;
  // Cierra el bloque catch de limpieza.
  }
// Termina la definición de start; definirla por sí solo no arranca el servidor.
}

// Equivale a if __name__ == '__main__': solo arranca al ejecutar este archivo directamente y captura un rechazo de start.
if (require.main === module) start().catch(error => {
  // Explica en la terminal por qué no se pudo completar el arranque.
  console.error('No se pudo iniciar la aplicación:', error.message);
  // Sugiere preparar la base y comprobar la identidad de Windows que utiliza la conexión integrada.
  console.error('Ejecuta npm run db:init y comprueba que usas tu cuenta de Windows con acceso a SQL Server.');
  // Indica a la terminal que el programa terminó con un problema.
  process.exitCode = 1;
// Cierra el callback que maneja los errores de arranque.
});

// Publica start en el objeto que recibirán otros archivos al hacer require de este módulo.
module.exports = { start };
