// Este script comprueba la conexión y las columnas de usuarios sin leer filas ni modificar la base.
// Se parece a un management command de diagnóstico de Django: reúne una tarea que se ejecuta desde la terminal.

// Importa el lector de configuración centralizada para saber qué servidor y base se comprobarán.
const { getConfig } = require('../src/config');
// Importa las funciones que obtienen el pool compartido y cierran sus conexiones.
const { getPool, closePool } = require('../src/database');

// Declara la comprobación asíncrona; las conexiones y consultas se esperarán con await.
async function check() {
  // Abre un bloque try para ejecutar la comprobación con limpieza posterior garantizada.
  try {
    // Lee la configuración que se usará también en el mensaje de confirmación.
    const config = getConfig();
    // Espera que esté disponible el pool conectado a SQL Server.
    const pool = await getPool();
    // Ejecuta SELECT TOP (0): valida la tabla y las tres columnas esperadas, pero devuelve cero filas.
    await pool.request().query('SELECT TOP (0) id, usuario, password_hash FROM dbo.Usuarios');
    // Muestra el servidor y la base comprobados cuando la consulta terminó correctamente.
    console.log(`Conexión correcta: ${config.server} / ${config.database}. Tabla dbo.Usuarios disponible.`);
  // Entra en finally tanto si la consulta funcionó como si se produjo un error.
  } finally {
    // Espera el cierre de las conexiones compartidas para que no queden recursos abiertos al terminar el script.
    await closePool();
  // Termina el bloque de limpieza obligatoria.
  }
// Termina la función de comprobación.
}

// Ejecuta la comprobación y captura un posible rechazo de su promesa.
check().catch(error => {
  // Escribe la explicación del fallo en la salida de errores de la terminal.
  console.error('Error de conexión:', error.message);
  // Establece un código de salida distinto de cero para indicar que el diagnóstico falló.
  process.exitCode = 1;
// Termina el manejador de errores del comando.
});
