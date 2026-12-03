// Configuración central del proyecto: cumple un papel parecido a settings.py en Django.
// process.env contiene variables de entorno, de manera similar a os.environ en Python.

// Importa el módulo nativo de archivos; el prefijo node: indica que viene incluido con Node.js.
const fs = require('node:fs');
// Importa utilidades de rutas para no depender de separadores específicos de Windows o Linux.
const path = require('node:path');

// __dirname es la carpeta de este archivo (src); subir un nivel obtiene crudapp, parecido a construir BASE_DIR.
const root = path.join(__dirname, '..');
// Construye la ruta absoluta del archivo .env ubicado en la raíz de crudapp.
const envPath = path.join(root, '.env');

// Define una función que carga y valida los ajustes cada vez que otro módulo necesita la configuración.
function getConfig() {
  // Si existe .env, carga sus valores en process.env sin sustituir las variables que ya estuvieran definidas en el entorno.
  if (fs.existsSync(envPath)) process.loadEnvFile(envPath);
  // Usa DB_NAME cuando tiene valor; || selecciona CrudAppDB como alternativa cuando la variable falta o está vacía.
  const database = process.env.DB_NAME || 'CrudAppDB';
  // Valida con una expresión regular: letra inicial y hasta 127 letras, dígitos o guiones bajos adicionales.
  if (!/^[A-Za-z][A-Za-z0-9_]{0,127}$/.test(database)) {
    // throw lanza una excepción, como raise en Python, e interrumpe la lectura de una configuración inválida.
    throw new Error('DB_NAME debe empezar con una letra y contener solo letras, números o guiones bajos.');
  // Cierra la validación del nombre de la base.
  }
  // Convierte a número el texto recibido en PORT; si falta, utiliza el puerto 3000.
  const port = Number(process.env.PORT || 3000);
  // Rechaza números no enteros o fuera del intervalo de puertos; ! significa negación y || significa «o».
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT no es válido.');
  // Define una función flecha local que lee una opción yes/no; fallback es el valor predeterminado.
  const yesNo = (name, fallback) => {
    // Accede a una variable por su nombre dinámico con corchetes y normaliza el texto a minúsculas.
    const value = (process.env[name] || fallback).toLowerCase();
    // includes comprueba pertenencia al arreglo, parecido a «value in [...]»; lanza un error si el valor no es válido.
    if (!['yes', 'no'].includes(value)) throw new Error(`${name} debe ser yes o no.`);
    // Entrega el texto normalizado que se utilizará al construir la conexión ODBC.
    return value;
  // Termina la función flecha yesNo; el punto y coma cierra la declaración de la constante.
  };
  // Devuelve un objeto de configuración, de uso parecido a un diccionario de ajustes de Python.
  return {
    // Selecciona el servidor; en una cadena JS, \\ representa una sola barra inversa entre equipo e instancia.
    server: process.env.DB_SERVER || 'LAPTOPMAU\\SQLEXPRESS',
    // Abreviatura de database: database; agrega al objeto el nombre de base que ya se validó.
    database,
    // Indica qué controlador ODBC instalado en Windows utilizará la conexión.
    driver: process.env.DB_DRIVER || 'ODBC Driver 18 for SQL Server',
    // Lee y valida si se debe cifrar la conexión; de forma predeterminada devuelve yes.
    encrypt: yesNo('DB_ENCRYPT', 'yes'),
    // Configura la confianza en el certificado del servidor local, igual que la opción marcada en SSMS.
    trustCertificate: yesNo('DB_TRUST_SERVER_CERTIFICATE', 'yes'),
    // Limita por defecto el servidor web a este equipo mediante la dirección de loopback.
    host: process.env.HOST || '127.0.0.1',
    // Agrega el puerto como número, usando nuevamente la abreviatura de propiedades del objeto.
    port,
    // Obtiene el secreto para firmar sesiones; createApp rechazará un valor vacío o demasiado corto.
    sessionSecret: process.env.SESSION_SECRET || ''
  // Cierra el objeto que devuelve getConfig.
  };
// Termina la función de lectura de configuración.
}

// Expone la función y ambas rutas para que otros módulos puedan reutilizarlas con require.
module.exports = { getConfig, root, envPath };
