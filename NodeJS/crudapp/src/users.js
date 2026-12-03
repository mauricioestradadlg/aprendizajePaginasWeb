// Este módulo reúne el acceso a los usuarios, una responsabilidad que en Django suele verse en el modelo y su manager.
// Aquí no hay ORM: se escriben consultas SQL explícitas y se pasan sus valores como parámetros separados.

// Importa los tipos SQL y la función que proporciona el pool compartido de conexiones.
const { sql, getPool } = require('./database');

// Declara una búsqueda asíncrona por nombre de usuario; su resultado llegará mediante una promesa.
async function findByUsername(usuario) {
  // Espera el pool conectado antes de preparar la consulta.
  const pool = await getPool();
  // Crea una solicitud SQL; await esperará el resultado de la cadena completa que termina en query.
  const result = await pool.request()
    // Vincula el valor usuario a @usuario con tipo NVARCHAR(50), sin concatenarlo con el texto SQL.
    .input('usuario', sql.NVarChar(50), usuario)
    // Ejecuta un SELECT parametrizado y renombra password_hash como passwordHash para usarlo en JavaScript.
    .query('SELECT id, usuario, password_hash AS passwordHash FROM dbo.Usuarios WHERE usuario = @usuario');
  // Devuelve la primera fila o null si no existe, parecido al resultado de una búsqueda con first() en Django.
  return result.recordset[0] || null;
// Termina la búsqueda por nombre de usuario.
}

// Declara una búsqueda asíncrona por identificador que solo expone los datos públicos del usuario.
async function findPublicById(id) {
  // Espera el pool compartido que ejecutará la consulta.
  const pool = await getPool();
  // Prepara una solicitud y esperará el resultado final de query.
  const result = await pool.request()
    // Vincula el identificador a @id como entero SQL para que sea un dato y no parte del código de la consulta.
    .input('id', sql.Int, id)
    // Consulta únicamente id y usuario; deja el hash de la contraseña fuera de este resultado público.
    .query('SELECT id, usuario FROM dbo.Usuarios WHERE id = @id');
  // Devuelve la primera fila encontrada o null cuando el identificador no existe.
  return result.recordset[0] || null;
// Termina la búsqueda pública por identificador.
}

// Declara la creación de una cuenta y extrae usuario y passwordHash del objeto recibido como argumento.
async function create({ usuario, passwordHash }) {
  // Espera la conexión antes de intentar insertar los datos.
  const pool = await getPool();
  // Abre un bloque try para distinguir un usuario duplicado de otros errores de SQL Server.
  try {
    // Prepara una solicitud; await esperará la inserción y las filas devueltas por su cláusula OUTPUT.
    const result = await pool.request()
      // Vincula el nombre de usuario como un parámetro Unicode de hasta 50 caracteres.
      .input('usuario', sql.NVarChar(50), usuario)
      // Vincula el hash ya calculado como VARCHAR(512); aquí nunca se guarda la contraseña original.
      .input('passwordHash', sql.VarChar(512), passwordHash)
      // Ejecuta tres líneas de SQL dentro de una cadena; no son instrucciones JavaScript independientes.
      // INSERT INTO indica la tabla y las columnas que recibirán el nombre y el hash.
      // OUTPUT INSERTED devuelve el id generado y el nombre de la cuenta recién insertada.
      // VALUES usa @usuario y @passwordHash, los parámetros definidos con input, para evitar concatenar datos al SQL.
      .query(`INSERT INTO dbo.Usuarios (usuario, password_hash)
        OUTPUT INSERTED.id, INSERTED.usuario
        VALUES (@usuario, @passwordHash)`);
    // Devuelve la fila creada que SQL Server entregó en recordset gracias a OUTPUT.
    return result.recordset[0];
  // Cierra el intento de inserción y captura cualquier excepción que se haya producido.
  } catch (error) {
    // Obtiene el número del error principal o del error interno; ?. evita fallar si no existe alguna propiedad intermedia.
    const number = error.number || error.originalError?.info?.number;
    // Reconoce los códigos 2601 y 2627, que SQL Server usa para violaciones de unicidad, como un usuario repetido.
    if ([2601, 2627].includes(number)) {
      // Crea un error con un mensaje de aplicación comprensible para la persona que intenta registrarse.
      const duplicate = new Error('Ese nombre de usuario ya está registrado.');
      // Añade un código propio para que la ruta HTTP pueda reconocer este caso sin depender del texto del mensaje.
      duplicate.code = 'DUPLICATE_USER';
      // Lanza el error de usuario duplicado para que la capa de rutas prepare la respuesta correspondiente.
      throw duplicate;
    // Termina el caso especial de nombre duplicado.
    }
    // Propaga sin sustituirlo cualquier otro error que no corresponda a una violación de unicidad.
    throw error;
  // Termina el bloque de manejo de errores.
  }
// Termina la función que crea usuarios.
}

// Publica estas tres funciones como la interfaz de acceso a usuarios que consumirán las rutas y las pruebas.
module.exports = { findByUsername, findPublicById, create };
