// Protección de contraseñas: estas funciones cumplen un papel parecido a make_password y check_password en Django.
// Un hash permite comprobar una contraseña; no es un cifrado del que se pueda recuperar el texto original.

// Importa generación aleatoria, derivación scrypt y comparación de bytes diseñada para evitar atajos de tiempo por contenido.
const { randomBytes, scrypt, timingSafeEqual } = require('node:crypto');
// Importa el adaptador que transforma funciones con callback de Node.js en funciones que devuelven una Promise.
const { promisify } = require('node:util');

// Adapta scrypt para poder escribir await deriveKey(...) en lugar de pasar un callback al terminar el cálculo.
const deriveKey = promisify(scrypt);
// Fija el coste de scrypt: N y r controlan trabajo/memoria, p el parámetro de paralelismo y maxmem limita a 64 MiB.
const options = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
// Forma un hash ficticio con el mismo formato para ejecutar scrypt incluso cuando no existe el usuario solicitado.
// repeat genera ceros de relleno; la ruta de login exige además que el usuario exista, por lo que esto no crea una cuenta.
const DUMMY_HASH = `scrypt$32768$8$1$${'0'.repeat(32)}$${'0'.repeat(128)}`;

// Define una función asíncrona que recibe una contraseña y devuelve su representación segura para guardar en SQL Server.
async function hashPassword(password) {
  // Genera 16 bytes aleatorios y los representa con 32 dígitos hexadecimales; esta sal hace distintos los hashes de claves iguales.
  const salt = randomBytes(16).toString('hex');
  // Espera una clave derivada de 64 bytes a partir de contraseña, sal y opciones; scrypt realiza el trabajo fuera del hilo de JavaScript.
  const key = await deriveKey(password, salt, 64, options);
  // Devuelve algoritmo, parámetros, sal y clave hexadecimal separados por $; se guardan juntos para verificar después.
  return `scrypt$32768$8$1$${salt}$${key.toString('hex')}`;
// Termina la función que genera hashes.
}

// Define la comprobación: recibe el texto introducido y el hash que ya estaba guardado en la base.
async function verifyPassword(password, storedHash) {
  // Convierte el hash a texto y lo divide por $ en seis partes: algoritmo, N, r, p, sal y clave.
  const parts = String(storedHash).split('$');
  // Comprueba que haya seis partes y que algoritmo y parámetros coincidan exactamente con el formato que generamos.
  if (parts.length !== 6 || parts.slice(0, 4).join('$') !== 'scrypt$32768$8$1' ||
      // Completa la condición: sal de 32 dígitos hexadecimales y clave de 128; si algo falla, devuelve false sin derivar.
      !/^[a-f0-9]{32}$/.test(parts[4]) || !/^[a-f0-9]{128}$/.test(parts[5])) return false;
  // Repite scrypt con la contraseña presentada y la sal guardada; una contraseña correcta producirá los mismos 64 bytes.
  const key = await deriveKey(password, parts[4], 64, options);
  // Convierte la clave guardada de hexadecimal a bytes y compara ambos buffers sin detenerse en el primer byte diferente.
  return timingSafeEqual(key, Buffer.from(parts[5], 'hex'));
// Termina la función de comprobación de contraseñas.
}

// Exporta las dos funciones y el hash ficticio para que las utilicen las rutas y las pruebas.
module.exports = { hashPassword, verifyPassword, DUMMY_HASH };
