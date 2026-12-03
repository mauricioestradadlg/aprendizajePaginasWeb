// Este módulo concentra la conexión con SQL Server; cumple una parte del papel de DATABASES en settings.py.
// Aquí usamos el cliente SQL directamente: un pool reutiliza conexiones y las promesas permiten esperar operaciones de entrada/salida.

// Carga el cliente mssql con el controlador msnodesqlv8, que permite autenticar con la cuenta de Windows del proceso.
const sql = require('mssql/msnodesqlv8');
// Importa getConfig del módulo vecino; la desestructuración extrae esa función del objeto exportado.
const { getConfig } = require('./config');

// Las llaves protegen los valores de la cadena ODBC, incluso si contienen ';'.
// Define una función flecha: convierte el valor en texto, escapa cada llave de cierre y lo envuelve entre llaves para ODBC.
const odbcValue = value => `{${String(value).replaceAll('}', '}}')}}`;

// Declara una función reutilizable que abre una base; el argumento database permite elegir otra, como master.
function openDatabase(database) {
  // Lee la configuración centralizada, comparable a consultar los valores de settings.py.
  const config = getConfig();
  // Empieza un arreglo con los campos que formarán la cadena de conexión ODBC.
  const connectionString = [
    // Indica el controlador ODBC instalado; la interpolación ${...} inserta el valor protegido por odbcValue.
    `Driver=${odbcValue(config.driver)}`,
    // Indica el equipo y la instancia de SQL Server definidos en la configuración.
    `Server=${odbcValue(config.server)}`,
    // Elige la base recibida o, si no hay una, la base predeterminada; || usa el segundo valor cuando el primero es falso o falta.
    `Database=${odbcValue(database || config.database)}`,
    // Activa la autenticación integrada de Windows: no se envían usuario ni contraseña de SQL Server.
    'Trusted_Connection=Yes',
    // Añade la opción que indica si el tráfico de la conexión se cifra.
    `Encrypt=${config.encrypt}`,
    // Añade la opción para confiar en el certificado del servidor local, según la configuración.
    `TrustServerCertificate=${config.trustCertificate}`
  // Cierra el arreglo, une sus elementos con punto y coma y agrega el separador final de la cadena ODBC.
  ].join(';') + ';';
  // Construye un pool: administra varias conexiones reutilizables en vez de abrir una nueva por cada consulta.
  const pool = new sql.ConnectionPool({
    // Conserva el nombre del servidor en las opciones generales del cliente SQL.
    server: config.server,
    // Conserva el nombre de la base seleccionada en las opciones del pool.
    database: database || config.database,
    // Incluye la variable connectionString; esta forma abreviada equivale a connectionString: connectionString.
    connectionString,
    // Limita a 10 000 milisegundos el tiempo para establecer la conexión.
    connectionTimeout: 10000,
    // Limita a 15 000 milisegundos el tiempo de espera de cada consulta.
    requestTimeout: 15000,
    // Permite de cero a cinco conexiones y cierra las que permanezcan inactivas durante 30 000 milisegundos.
    pool: { min: 0, max: 5, idleTimeoutMillis: 30000 },
    // Declara también en las opciones del controlador que se utilizará la autenticación de Windows.
    options: { trustedConnection: true }
  // Cierra el objeto de opciones y termina la construcción del pool.
  });
  // Registra un manejador del evento error; muestra un código diagnóstico sin imprimir la cadena de conexión.
  pool.on('error', error => console.error('Error del pool SQL Server:', error.code || 'SQL_ERROR'));
  // Inicia la conexión y devuelve su promesa: quien llame a esta función puede usar await para esperar el pool conectado.
  return pool.connect();
// Termina la función que abre una conexión administrada por un pool.
}

// Reserva una variable a nivel de módulo para compartir la promesa de conexión entre las solicitudes.
let poolPromise;
// Declara la función que devuelve el mismo pool compartido a las partes de la aplicación que consultan usuarios.
function getPool() {
  // Comprueba si todavía no hay una conexión en curso o disponible.
  if (!poolPromise) {
    // Guarda la promesa inmediatamente para compartirla; catch intercepta un posible fallo al conectarse.
    poolPromise = openDatabase().catch(error => {
      // Vacía la referencia tras un fallo para que una solicitud posterior pueda intentar conectarse de nuevo.
      poolPromise = undefined;
      // Vuelve a lanzar el error para que el código que esperaba el pool también sepa que la conexión falló.
      throw error;
    // Cierra la función que maneja el rechazo de la promesa y termina la asignación.
    });
  // Termina la condición que crea el pool solo cuando hace falta.
  }
  // Devuelve la promesa compartida, tanto si sigue conectándose como si ya se resolvió.
  return poolPromise;
// Termina getPool.
}

// Declara una función asíncrona para liberar las conexiones; async hace que siempre devuelva una promesa.
async function closePool() {
  // Conserva localmente la promesa actual antes de quitarla de la variable compartida.
  const pending = poolPromise;
  // Limpia la referencia del módulo para que no se reutilice un pool que se está cerrando.
  poolPromise = undefined;
  // Si existía un pool, primero espera su conexión y después espera su cierre; cada await corresponde a una promesa distinta.
  if (pending) await (await pending).close();
// Termina la función de cierre.
}

// Exporta el cliente SQL y las funciones para que otros archivos puedan importarlos con require.
module.exports = { sql, openDatabase, getPool, closePool };
