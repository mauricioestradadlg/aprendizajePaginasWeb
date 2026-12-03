// Este script comprueba el recorrido HTTP completo usando SQL Server real y una cuenta temporal.
// Es comparable a una prueba de integración de Django con su cliente de pruebas, aunque aquí se usa fetch contra Express.
// Al ejecutarse crea y elimina su cuenta temporal; los bloques finally se encargan de la limpieza.

// Prueba real: crea una sola cuenta temporal y la elimina al finalizar.
// Importa las aserciones estrictas de Node.js; si una condición no se cumple, se lanza un error.
const assert = require('node:assert/strict');
// Importa once para convertir la espera de un evento del servidor en una promesa.
const { once } = require('node:events');
// Importa la generación criptográfica de bytes que hará únicos los datos temporales.
const { randomBytes } = require('node:crypto');
// Importa la fábrica que construye la aplicación Express sin iniciarla todavía.
const { createApp } = require('../src/app');
// Importa la configuración local para utilizar el secreto de sesión de la aplicación.
const { getConfig } = require('../src/config');
// Importa el pool, su cierre y los tipos SQL necesarios para la limpieza parametrizada.
const { getPool, closePool, sql } = require('../src/database');
// Importa la verificación de contraseñas para comprobar el hash almacenado, sin comparar contraseñas en texto plano.
const { verifyPassword } = require('../src/passwords');
// Importa el módulo real de usuarios; la prueba consultará SQL Server en vez de un sustituto en memoria.
const users = require('../src/users');

// Declara la prueba principal asíncrona que agrupa el registro, el acceso y el cierre de sesión.
async function verify() {
  // Genera un nombre de cuenta con prefijo reconocible y un sufijo aleatorio para reducir colisiones con usuarios existentes.
  const usuario = `prueba_${randomBytes(12).toString('hex')}`;
  // Genera una contraseña aleatoria exclusiva para esta prueba.
  const contrasena = randomBytes(24).toString('hex');
  // Construye Express con el acceso real a usuarios y el secreto local; desactiva el límite de intentos solo para esta prueba.
  const app = createApp({ users, sessionSecret: getConfig().sessionSecret, rateLimit: false });
  // Espera el pool real que también se usará para eliminar la cuenta temporal al finalizar.
  const pool = await getPool();
  // Inicia el servidor solo en la interfaz local; el puerto 0 solicita al sistema un puerto disponible.
  const server = app.listen(0, '127.0.0.1');
  // Reserva una variable mutable para recordar la cookie de sesión entre peticiones, como hace un navegador.
  let cookie = '';
  // Abre el bloque de prueba cuya limpieza se ejecutará en finally, incluso si falla una aserción.
  try {
    // Espera el evento listening antes de enviar peticiones al servidor.
    await once(server, 'listening');
    // Construye la dirección local con el puerto asignado realmente por el sistema.
    const url = `http://127.0.0.1:${server.address().port}`;
    // Define un ayudante asíncrono para hacer peticiones a una ruta y, opcionalmente, enviar campos de formulario.
    const request = async (route, fields) => {
      // Envía la petición HTTP con fetch y espera su respuesta usando las opciones siguientes.
      const response = await fetch(url + route, {
        // Evita seguir las redirecciones automáticamente para poder comprobar su código y su destino.
        redirect: 'manual',
        // Si ya existe una cookie, la adjunta en la cabecera Cookie; en caso contrario usa un objeto de cabeceras vacío.
        headers: cookie ? { Cookie: cookie } : {},
        // Expande opciones de POST y cuerpo codificado si hay campos; sin campos conserva el GET predeterminado de fetch.
        ...(fields ? { method: 'POST', body: new URLSearchParams(fields) } : {})
      // Cierra las opciones de fetch y termina la espera de la respuesta HTTP.
      });
      // Lee la cabecera Set-Cookie por si el servidor creó, renovó o eliminó la sesión.
      const nextCookie = response.headers.get('set-cookie');
      // Si llegó una cookie, conserva su nombre y valor quitando los atributos que siguen al primer punto y coma.
      if (nextCookie) cookie = nextCookie.split(';')[0];
      // Devuelve la respuesta y su cuerpo HTML ya leído; await espera el texto antes de construir el resultado.
      return { response, html: await response.text() };
    // Termina la función auxiliar de peticiones.
    };
    // Define un ayudante que obtiene un token CSRF de una página, equivalente al token oculto de los formularios Django.
    const token = async route => {
      // Solicita la página que contiene el formulario con el token de la sesión actual.
      const page = await request(route);
      // Exige una respuesta 200 antes de intentar extraer el token del HTML.
      assert.equal(page.response.status, 200);
      // Extrae con una expresión regular el valor hexadecimal del campo oculto _csrf y lo devuelve.
      return page.html.match(/name="_csrf" value="([a-f0-9]+)"/)[1];
    // Termina el ayudante que obtiene tokens para los POST de la prueba.
    };
    // Comprueba que visitar el inicio sin una sesión válida produce una redirección 303.
    assert.equal((await request('/inicio')).response.status, 303);
    // Envía el registro con el usuario y contraseña temporales, junto con un token CSRF obtenido de la página de registro.
    const registration = await request('/registro', { usuario, contrasena, _csrf: await token('/registro') });
    // Comprueba que un registro correcto responde con una redirección 303.
    assert.equal(registration.response.status, 303);
    // Comprueba que esa redirección vuelve al login con la marca de cuenta registrada.
    assert.equal(registration.response.headers.get('location'), '/login?registrado=1');
    // Busca directamente en SQL Server la cuenta recién creada mediante el módulo de acceso a usuarios.
    const saved = await users.findByUsername(usuario);
    // Exige que la cuenta exista realmente en la base de datos.
    assert.ok(saved, 'La cuenta debe existir en SQL Server.');
    // Comprueba que el hash guardado acepta la contraseña original mediante el verificador de contraseñas.
    assert.equal(await verifyPassword(contrasena, saved.passwordHash), true);
    // Intenta registrar el mismo nombre en mayúsculas para comprobar también la regla de unicidad sin distinguir su capitalización.
    const duplicate = await request('/registro', { usuario: usuario.toUpperCase(), contrasena, _csrf: await token('/registro') });
    // Exige un conflicto HTTP 409 para ese duplicado, lo que comprueba la restricción real de SQL Server.
    assert.equal(duplicate.response.status, 409, 'SQL Server debe rechazar duplicados incluso con mayúsculas.');
    // Envía el formulario de login con los datos correctos y un token CSRF válido para la sesión actual.
    const login = await request('/login', { usuario, contrasena, _csrf: await token('/login') });
    // Comprueba que la autenticación correcta responde con una redirección 303.
    assert.equal(login.response.status, 303);
    // Comprueba que el destino después de iniciar sesión es la pantalla /inicio.
    assert.equal(login.response.headers.get('location'), '/inicio');
    // Solicita la pantalla protegida usando la cookie que guardó el ayudante de peticiones.
    const home = await request('/inicio');
    // Exige que el usuario autenticado pueda acceder al inicio con una respuesta 200.
    assert.equal(home.response.status, 200);
    // Comprueba que el HTML del saludo incluye el nombre de la cuenta temporal.
    assert.ok(home.html.includes(usuario));
    // Envía el cierre de sesión por POST con el token CSRF obtenido de la pantalla protegida.
    const logout = await request('/logout', { _csrf: await token('/inicio') });
    // Comprueba que cerrar sesión produce la redirección esperada.
    assert.equal(logout.response.status, 303);
    // Intenta entrar otra vez al inicio y comprueba que la sesión cerrada obliga a volver al login.
    assert.equal((await request('/inicio')).response.headers.get('location'), '/login');
    // Informa que se verificaron el registro, el hash, los duplicados, la autenticación, el saludo y la salida.
    console.log('SQL Server: registro, hash, usuario duplicado, login, saludo y cierre de sesión correctos.');
  // Entra en la limpieza obligatoria aunque alguna comprobación anterior haya lanzado un error.
  } finally {
    // Protege el borrado de la cuenta con otro try para que un fallo al borrarla no impida cerrar el servidor y las conexiones.
    try {
      // Prepara el borrado y vincula el nombre temporal como parámetro NVARCHAR(50) para seleccionar solo esa cuenta.
      await pool.request().input('usuario', sql.NVarChar(50), usuario)
        // Ejecuta el DELETE parametrizado de limpieza; @usuario contiene el nombre generado al principio de esta prueba.
        .query('DELETE FROM dbo.Usuarios WHERE usuario = @usuario');
      // Confirma que la consulta de eliminación de la cuenta temporal terminó correctamente.
      console.log('Cuenta temporal de prueba eliminada.');
    // Entra en la limpieza final de recursos, incluso si la consulta DELETE falló.
    } finally {
      // Envuelve el cierre del servidor, basado en un callback, en una promesa que pueda esperarse con await.
      await new Promise(resolve => {
        // Pide cerrar el servidor y usa resolve como callback para completar la promesa cuando termine el cierre.
        server.close(resolve);
        // Cierra también las conexiones HTTP abiertas para que ninguna retenga la finalización del servidor.
        server.closeAllConnections();
      // Termina la construcción de la promesa y espera que el cierre HTTP haya finalizado.
      });
      // Espera el cierre del pool de SQL Server para liberar sus conexiones.
      await closePool();
    // Termina el bloque final que libera el servidor y el pool.
    }
  // Termina el bloque de limpieza de la prueba principal.
  }
// Termina la función de verificación.
}

// Ejecuta la verificación y captura cualquier error propagado por las peticiones, las aserciones o la limpieza.
verify().catch(error => {
  // Escribe en la terminal la causa por la que falló la comprobación con la base real.
  console.error('Falló la comprobación con SQL Server:', error.message);
  // Marca el proceso con un código de salida de error para que npm y la terminal detecten el fallo.
  process.exitCode = 1;
// Termina el manejador de errores de esta prueba de integración.
});
