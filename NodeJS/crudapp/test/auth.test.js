// Este archivo comprueba el registro, el login y la sesión mediante peticiones HTTP reales.
// Equivale a un módulo de tests de Django, pero usa el ejecutor de pruebas incluido en Node.js.
// Importa las aserciones estrictas: hacen fallar una prueba si un resultado no coincide con lo esperado.
const assert = require('node:assert/strict');
// Importa once para esperar a que el servidor emita una sola vez el evento de estar listo.
const { once } = require('node:events');
// Importa la función test que define cada caso, equivalente a escribir un método test_ en Django.
const test = require('node:test');
// Importa la fábrica de la aplicación para probar las mismas rutas que utiliza el servidor real.
const { createApp } = require('../src/app');
// Importa las funciones reales para generar y verificar hashes de contraseñas.
const { hashPassword, verifyPassword } = require('../src/passwords');

// Define una contraseña ficticia compartida por las pruebas; no pertenece a una cuenta real.
const PASSWORD = 'UnaClaveSegura123!';

// Este repositorio mantiene las pruebas independientes de SQL Server.
// La aplicación debe usar las mismas operaciones con el repositorio real.
// Crea un repositorio simulado: sustituye las consultas SQL por operaciones sobre una lista en memoria.
function memoryUsers() {
  // Cada llamada empieza con una lista vacía, para que una prueba no herede los usuarios de otra.
  const rows = [];
  // Devuelve un objeto con las mismas operaciones que ofrece el repositorio conectado a SQL Server.
  return {
    // Expone la lista a las pruebas para comprobar cuántas cuentas se crearon y qué contienen.
    rows,
    // Declara un método asíncrono de búsqueda, equivalente en intención a filtrar un modelo por usuario.
    async findByUsername(usuario) {
      // Busca sin distinguir mayúsculas; si no hay coincidencia, devuelve null como el repositorio real.
      return rows.find((row) => row.usuario.toLowerCase() === usuario.toLowerCase()) || null;
    // Termina el método de búsqueda y separa la siguiente propiedad del objeto.
    },
    // Recibe un objeto y extrae el nombre y el hash mediante desestructuración de sus propiedades.
    async create({ usuario, passwordHash }) {
      // Espera la búsqueda para impedir que el repositorio simulado acepte nombres repetidos.
      if (await this.findByUsername(usuario)) {
        // Construye el error que representará una violación de la restricción de usuario único.
        const error = new Error('Usuario existente');
        // Usa el código que reconoce la ruta de registro para mostrar el mensaje de duplicado.
        error.code = 'DUPLICATE_USER';
        // Interrumpe la creación y rechaza la promesa del método con ese error.
        throw error;
      // Termina la rama que maneja el nombre ya existente.
      }
      // Prepara una fila con un identificador sencillo y los valores recibidos por el método.
      const row = { id: rows.length + 1, usuario, passwordHash };
      // Agrega la fila a la lista que actúa como tabla temporal durante esta prueba.
      rows.push(row);
      // Devuelve solo los datos públicos de la cuenta, sin exponer el hash de la contraseña.
      return { id: row.id, usuario: row.usuario };
    // Termina el método de creación de cuentas del repositorio simulado.
    },
    // Define la búsqueda por identificador que utiliza la pantalla de inicio para validar la cuenta.
    async findPublicById(id) {
      // Encuentra la fila cuyo identificador coincide estrictamente con el recibido.
      const row = rows.find((user) => user.id === id);
      // Devuelve los datos públicos si existe la fila; en caso contrario, devuelve null.
      return row ? { id: row.id, usuario: row.usuario } : null;
    // Termina el método de consulta pública del usuario.
    },
  // Termina el objeto que reúne la lista y las operaciones del repositorio.
  };
// Termina la función que construye un repositorio independiente para cada prueba.
}

// Prepara los recursos de cada prueba, de forma parecida a setUp y al cliente de pruebas de Django.
async function fixture(t) {
  // Crea un repositorio vacío para aislar los datos de este caso de prueba.
  const users = memoryUsers();
  // Construye Express inyectando las dependencias de pruebas en lugar de usar SQL Server.
  const app = createApp({
    // Entrega el repositorio simulado bajo la propiedad users que espera createApp.
    users,
    // Usa un secreto exclusivo de pruebas para firmar las cookies de sesión.
    sessionSecret: 'secreto-exclusivo-de-pruebas-con-mas-de-32-caracteres',
    // Desactiva el límite de intentos para que las comprobaciones de errores no se bloqueen entre sí.
    rateLimit: false,
  // Termina las opciones y ejecuta la creación de la aplicación.
  });
  // Inicia un servidor solo local; el puerto 0 permite que Windows elija un puerto libre.
  const server = app.listen(0, '127.0.0.1');
  // Espera a que el servidor esté escuchando antes de enviarle peticiones.
  await once(server, 'listening');
  // Registra la limpieza de recursos al acabar la prueba, equivalente en propósito a tearDown.
  t.after(() => new Promise((resolve, reject) => {
    // Cierra el servidor y resuelve o rechaza la promesa según el resultado del cierre.
    server.close((error) => (error ? reject(error) : resolve()));
    // Cierra también conexiones HTTP persistentes para que no demoren el final de la prueba.
    server.closeAllConnections();
  // Termina la promesa de limpieza y el registro de la función que se ejecutará al finalizar.
  }));
  // Forma la URL base utilizando el puerto que el sistema asignó al servidor de esta prueba.
  const base = `http://127.0.0.1:${server.address().port}`;

  // Construye un cliente HTTP sencillo que conserva cookies, como django.test.Client.
  function browser(initialCookie = '') {
    // Conserva la cookie de este cliente en una variable privada; puede empezar con una cookie anterior.
    let cookie = initialCookie;
    // Devuelve las operaciones con las que las pruebas simularán un navegador.
    return {
      // Expone la cookie actual mediante un getter para comprobar cambios de sesión sin modificarla.
      get cookie() { return cookie; },
      // Define una petición que usa GET por defecto y POST cuando recibe campos de formulario.
      async request(path, fields) {
        // Incluye la cookie guardada si existe; si no existe, envía las cabeceras vacías.
        const headers = cookie ? { Cookie: cookie } : {};
        // Impide seguir redirecciones automáticamente para poder comprobar cada respuesta 303.
        const options = { headers, redirect: 'manual' };
        // Distingue una visita GET de un envío POST por la presencia del argumento fields.
        if (fields !== undefined) {
          // Configura el método utilizado al enviar los campos del formulario.
          options.method = 'POST';
          // Codifica los campos como un formulario HTML; fetch asigna el tipo de contenido apropiado.
          options.body = new URLSearchParams(fields);
        // Termina la configuración específica de los envíos de formulario.
        }
        // Envía la petición a la ruta solicitada y espera la respuesta del servidor real de pruebas.
        const response = await fetch(`${base}${path}`, options);
        // Lee la cabecera mediante la que el servidor crea, renueva o elimina la cookie de sesión.
        const setCookie = response.headers.get('set-cookie');
        // Guarda solo nombre y valor: los atributos de Set-Cookie no se reenvían en la cabecera Cookie.
        if (setCookie) cookie = setCookie.split(';', 1)[0];
        // Resume la respuesta en un objeto cómodo de consultar desde las aserciones.
        return {
          // Conserva el estado HTTP, como 200, 303, 400 o 403.
          status: response.status,
          // Conserva el destino de una redirección, equivalente a revisar response.url en un test de Django.
          location: response.headers.get('location'),
          // Lee de forma asíncrona el cuerpo de la respuesta como texto HTML.
          html: await response.text(),
          // Conserva las cabeceras para comprobar propiedades como la política de caché.
          headers: response.headers,
        // Termina el objeto que representa la respuesta HTTP.
        };
      // Termina el método que envía peticiones y actualiza la cookie del cliente.
      },
      // Define un ayudante que obtiene del formulario un token CSRF asociado a la sesión de este cliente.
      async token(path) {
        // Visita la página usando este mismo cliente para recibir tanto el HTML como su cookie de sesión.
        const page = await this.request(path);
        // Exige una página válida antes de intentar extraer el token de su formulario.
        assert.equal(page.status, 200, `No se pudo abrir ${path}`);
        // Localiza el valor del input oculto _csrf; cumple un papel parecido a csrfmiddlewaretoken en Django.
        const match = page.html.match(/name=["']_csrf["'][^>]*value=["']([^"']+)["']/);
        // Falla con una explicación clara si el formulario no incluye su token de protección.
        assert.ok(match, `Falta el token CSRF en ${path}`);
        // Devuelve el primer grupo capturado por la expresión regular, que contiene el valor del token.
        return match[1];
      // Termina el método que extrae el token CSRF del formulario.
      },
    // Termina el objeto de operaciones del cliente HTTP.
    };
  // Termina la fábrica de clientes; cada cliente conserva su propia cookie mediante un cierre léxico.
  }
  // Entrega a la prueba el repositorio y la fábrica de clientes preparados para este servidor.
  return { users, browser };
// Termina la preparación asíncrona de los recursos de una prueba.
}

// Extrae el texto del mensaje de error para poder comparar respuestas sin depender del resto del HTML.
function alertText(html) {
  // Busca el contenido de un elemento con role="alert", que también identifica el error para lectores de pantalla.
  const match = html.match(/role=["']alert["'][^>]*>([\s\S]*?)<\/(?:p|div|section)>/);
  // Comprueba que la página informa el error mediante un elemento accesible.
  assert.ok(match, 'El error debe mostrarse con role="alert"');
  // Quita las etiquetas interiores y los espacios de los extremos para obtener solo el mensaje visible.
  return match[1].replace(/<[^>]*>/g, '').trim();
// Termina el ayudante de lectura de mensajes de error.
}

// Define una prueba de las funciones de contraseñas, similar a probar make_password y check_password en Django.
test('las contraseñas se guardan con hash y sal, y se verifica la contraseña correcta', async () => {
  // Genera el primer hash a partir de la contraseña ficticia.
  const first = await hashPassword(PASSWORD);
  // Genera otro hash de la misma contraseña para comprobar que se usa una sal aleatoria nueva.
  const second = await hashPassword(PASSWORD);
  // Exige que el valor almacenado sea diferente de la contraseña en texto plano.
  assert.notEqual(first, PASSWORD);
  // Exige resultados diferentes pese a usar la misma contraseña, debido a las sales distintas.
  assert.notEqual(first, second, 'Cada contraseña necesita una sal diferente');
  // Comprueba que la contraseña correcta se valida contra el primer hash.
  assert.equal(await verifyPassword(PASSWORD, first), true);
  // Comprueba que una contraseña distinta es rechazada por ese mismo hash.
  assert.equal(await verifyPassword('OtraClaveIncorrecta', first), false);
// Termina y registra el caso de prueba de contraseñas.
});

// Define una prueba de integración que recorre las pantallas y las transiciones solicitadas en el dibujo.
test('registro, login, saludo y salida completan el flujo del dibujo', async (t) => {
  // Prepara el servidor y extrae el repositorio y la fábrica de clientes del objeto devuelto.
  const { users, browser } = await fixture(t);
  // Crea un cliente que inicialmente no tiene una sesión autenticada.
  const client = browser();
  // Intenta visitar la pantalla privada antes de iniciar sesión.
  const protectedPage = await client.request('/inicio');
  // Comprueba que el servidor responde con una redirección HTTP 303.
  assert.equal(protectedPage.status, 303);
  // Comprueba que esa redirección envía al visitante a la pantalla de login.
  assert.equal(protectedPage.location, '/login');

  // Envía el formulario de creación de cuenta mediante POST y conserva su respuesta.
  const register = await client.request('/registro', {
    // Proporciona el nombre y la contraseña como los campos que enviaría el formulario HTML.
    usuario: 'mauricio', contrasena: PASSWORD,
    // Visita primero el formulario para obtener un token CSRF válido de la misma sesión.
    _csrf: await client.token('/registro'),
  // Termina los campos y espera la respuesta del registro.
  });
  // Comprueba que la creación correcta responde con una redirección.
  assert.equal(register.status, 303);
  // Comprueba que se vuelve al login con un parámetro para mostrar la confirmación de registro.
  assert.equal(register.location, '/login?registrado=1');
  // Verifica que el repositorio recibió exactamente una cuenta nueva.
  assert.equal(users.rows.length, 1);
  // Verifica que el dato guardado para la contraseña no es su texto original.
  assert.notEqual(users.rows[0].passwordHash, PASSWORD);
  // Verifica que el hash guardado sí corresponde a la contraseña utilizada en el registro.
  assert.equal(await verifyPassword(PASSWORD, users.rows[0].passwordHash), true);

  // El registro vuelve al login: todavía no debe abrir una sesión autenticada.
  // Confirma que el registro no concedió acceso directo a la pantalla privada.
  assert.equal((await client.request('/inicio')).location, '/login');
  // Guarda la cookie anterior al login para comprobar que después no sirve como sesión autenticada.
  const anonymousCookie = client.cookie;
  // Envía las credenciales recién registradas a la ruta de inicio de sesión.
  const login = await client.request('/login', {
    // Reutiliza el mismo nombre y contraseña con los que se creó la cuenta.
    usuario: 'mauricio', contrasena: PASSWORD,
    // Obtiene del login un token CSRF perteneciente al cliente que enviará las credenciales.
    _csrf: await client.token('/login'),
  // Termina los campos del login y espera su respuesta HTTP.
  });
  // Verifica que el inicio de sesión correcto devuelve una redirección.
  assert.equal(login.status, 303);
  // Verifica que el destino es la pantalla privada de bienvenida.
  assert.equal(login.location, '/inicio');
  // Exige que el login renueve la cookie para prevenir que se reutilice un identificador de sesión anterior.
  assert.notEqual(client.cookie, anonymousCookie, 'El login debe renovar la sesión');
  // Conserva la cookie autenticada para comprobar que el logout también la invalida en el servidor.
  const authenticatedCookie = client.cookie;
  // Visita la pantalla de inicio con la cookie autenticada que el cliente guardó automáticamente.
  const home = await client.request('/inicio');
  // Comprueba que la pantalla privada ya se puede abrir correctamente.
  assert.equal(home.status, 200);
  // Comprueba que el HTML incluye el saludo de bienvenida.
  assert.match(home.html, /Hola/);
  // Comprueba que el saludo identifica al usuario que inició sesión.
  assert.match(home.html, /mauricio/);
  // Comprueba que el navegador recibe la instrucción de no almacenar la página privada en caché.
  assert.match(home.headers.get('cache-control'), /no-store/);

  // Simula el envío del formulario del botón Salir mediante una petición POST.
  const logout = await client.request('/logout', {
    // Usa el token CSRF de la página privada para autorizar el cierre de esta sesión.
    _csrf: await client.token('/inicio'),
  // Termina los campos de salida y espera la respuesta del servidor.
  });
  // Verifica que la salida responde con una redirección.
  assert.equal(logout.status, 303);
  // Verifica que el usuario vuelve a la pantalla de login.
  assert.equal(logout.location, '/login');
  // Confirma que el cliente actual ya no puede visitar la pantalla privada.
  assert.equal((await client.request('/inicio')).location, '/login');
  // Confirma que reenviar la antigua cookie autenticada tampoco recupera una sesión cerrada.
  assert.equal((await browser(authenticatedCookie).request('/inicio')).location, '/login');
  // Confirma que la cookie anónima anterior al login nunca obtuvo acceso a la cuenta.
  assert.equal((await browser(anonymousCookie).request('/inicio')).location, '/login');
// Termina y registra la prueba del flujo completo de pantallas.
});

// Define la prueba que comprueba el rechazo de nombres de usuario ya registrados.
test('se rechazan usuarios duplicados sin crear otra cuenta', async (t) => {
  // Prepara recursos independientes para probar el caso de usuario duplicado.
  const { users, browser } = await fixture(t);
  // Inserta una cuenta previa, como crear un usuario de preparación con el ORM dentro de un test de Django.
  await users.create({ usuario: 'ana', passwordHash: await hashPassword(PASSWORD) });
  // Crea el cliente que intentará registrar el mismo nombre otra vez.
  const client = browser();
  // Envía una segunda solicitud de registro para el nombre que ya existe.
  const duplicate = await client.request('/registro', {
    // Incluye el nombre repetido y una contraseña que cumple las reglas de registro.
    usuario: 'ana', contrasena: PASSWORD,
    // Incluye un token válido para comprobar el duplicado y no fallar antes por CSRF.
    _csrf: await client.token('/registro'),
  // Termina los campos y espera la respuesta al intento de duplicado.
  });
  // Exige el estado 409, que indica un conflicto con la cuenta existente.
  assert.equal(duplicate.status, 409);
  // Comprueba que el HTML presenta un mensaje de error accesible y con texto.
  assert.ok(alertText(duplicate.html));
  // Comprueba que sigue existiendo una sola cuenta después del intento rechazado.
  assert.equal(users.rows.length, 1);
  // Comprueba que el formulario de error no devuelve la contraseña enviada al cliente.
  assert.ok(!duplicate.html.includes(PASSWORD), 'No se devuelve la contraseña en el HTML');
// Termina y registra el caso de prueba de usuarios duplicados.
});

// Define varios intentos inválidos para comprobar la validación y el escape de datos mostrados en el formulario.
test('las entradas inválidas no se guardan ni se reflejan sin escapar', async (t) => {
  // Prepara una aplicación y un repositorio vacíos para este conjunto de entradas inválidas.
  const { users, browser } = await fixture(t);
  // Crea el cliente que enviará cada uno de los formularios de prueba.
  const client = browser();
  // Recorre una lista de formularios inválidos; fields representa uno distinto en cada vuelta.
  for (const fields of [
    // Prueba un nombre con menos de los tres caracteres mínimos.
    { usuario: 'ab', contrasena: PASSWORD },
    // Prueba una contraseña con menos de los ocho caracteres mínimos.
    { usuario: 'ana', contrasena: 'corta' },
    // Prueba texto típico de una inyección SQL, que no cumple el formato permitido para el nombre.
    { usuario: "' OR 1=1;--", contrasena: PASSWORD },
    // Prueba etiquetas de script para comprobar que no se devuelven como HTML ejecutable.
    { usuario: '<script>alert(1)</script>', contrasena: PASSWORD },
  // Termina la lista de casos y comienza el bloque que se ejecuta para cada formulario.
  ]) {
    // Envía los campos de la vuelta actual a la ruta de registro.
    const response = await client.request('/registro', {
      // Copia los campos mediante ... y agrega un token CSRF válido a ese formulario.
      ...fields, _csrf: await client.token('/registro'),
    // Termina el objeto enviado y espera la respuesta del servidor.
    });
    // Comprueba que la validación rechaza el formulario con el estado HTTP 400.
    assert.equal(response.status, 400);
    // Comprueba que la respuesta explica el error mediante un mensaje accesible.
    assert.ok(alertText(response.html));
    // Comprueba que el texto peligroso no aparece en la página como una etiqueta script sin escapar.
    assert.ok(!response.html.includes('<script>alert(1)</script>'));
    // Comprueba que la respuesta tampoco contiene la contraseña enviada en este intento.
    assert.ok(!response.html.includes(fields.contrasena));
  // Termina la comprobación del formulario actual y continúa con el siguiente si queda alguno.
  }
  // Comprueba que ninguno de los intentos inválidos creó una cuenta en el repositorio.
  assert.equal(users.rows.length, 0);
// Termina y registra la prueba de validación y escape de entradas.
});

// Define una prueba para evitar que el mensaje del login revele qué nombres tienen una cuenta.
test('login usa el mismo mensaje para usuario inexistente y contraseña incorrecta', async (t) => {
  // Prepara el repositorio y el cliente de pruebas de esta aplicación aislada.
  const { users, browser } = await fixture(t);
  // Crea una cuenta conocida para comparar una contraseña incorrecta con un usuario inexistente.
  await users.create({ usuario: 'ana', passwordHash: await hashPassword(PASSWORD) });
  // Crea un cliente anónimo que enviará los dos intentos de acceso.
  const client = browser();
  // Prepara una lista para guardar los mensajes visibles de ambos errores.
  const errors = [];
  // Ejecuta el mismo intento primero para un nombre inexistente y después para el nombre registrado.
  for (const usuario of ['nadie', 'ana']) {
    // Envía un formulario de login para el nombre de la vuelta actual.
    const response = await client.request('/login', {
      // Usa una contraseña incorrecta en ambos casos para que ninguno deba abrir una sesión.
      usuario, contrasena: 'UnaClaveIncorrecta123',
      // Agrega un token CSRF válido antes de evaluar la autenticación.
      _csrf: await client.token('/login'),
    // Termina los campos del intento y espera la respuesta HTTP.
    });
    // Comprueba que las credenciales se rechazan con el estado 401 de autenticación fallida.
    assert.equal(response.status, 401);
    // Extrae y guarda el mensaje que mostró la página para compararlo al acabar el recorrido.
    errors.push(alertText(response.html));
    // Comprueba que el intento fallido no concedió acceso a la pantalla privada.
    assert.equal((await client.request('/inicio')).location, '/login');
  // Termina el recorrido de los dos nombres de usuario.
  }
  // Exige que el mensaje exista: dos textos vacíos iguales no demostrarían que se informa el error.
  assert.ok(errors[0]);
  // Exige el mismo texto en ambos casos para no distinguir públicamente las cuentas existentes.
  assert.equal(errors[0], errors[1]);
// Termina y registra la prueba del mensaje genérico de autenticación.
});

// Define una prueba de protección CSRF; a diferencia del Client de Django por defecto, aquí siempre se comprueba.
test('POST sin token CSRF o con token de otra sesión no modifica cuentas', async (t) => {
  // Prepara el servidor y el repositorio vacío de esta prueba de formularios protegidos.
  const { users, browser } = await fixture(t);
  // Crea el cliente que enviará los formularios cuya protección se va a comprobar.
  const client = browser();
  // Crea otro cliente con una cookie distinta para simular un visitante de otra sesión.
  const stranger = browser();
  // Abre el registro con el primer cliente para que tenga su propia sesión y su propio token.
  await client.token('/registro');
  // Obtiene un token válido del segundo cliente, que no debe ser válido para el primero.
  const foreignToken = await stranger.token('/registro');
  // Recorre los casos de token vacío y token perteneciente a una sesión distinta.
  for (const token of ['', foreignToken]) {
    // Intenta crear una cuenta usando el token inválido de la vuelta actual.
    const response = await client.request('/registro', {
      // Mantiene válidos el nombre y la contraseña para aislar la comprobación de CSRF.
      usuario: 'ana', contrasena: PASSWORD, _csrf: token,
    // Termina los campos y espera la respuesta a la petición protegida.
    });
    // Exige el estado 403, que indica el rechazo del formulario por falta de autorización CSRF.
    assert.equal(response.status, 403);
  // Termina el recorrido de tokens inválidos.
  }
  // Comprueba que los formularios rechazados no llegaron a crear ninguna cuenta.
  assert.equal(users.rows.length, 0);
  // Envía el login sin token y empieza la aserción que revisará el estado de esa respuesta.
  assert.equal((await client.request('/login', {
    // Incluye credenciales pero omite deliberadamente el campo _csrf.
    usuario: 'ana', contrasena: PASSWORD,
  // Cierra los campos y la petición; comprueba que su estado también es 403.
  })).status, 403);
  // Comprueba que el cierre de sesión mediante POST también requiere un token CSRF.
  assert.equal((await client.request('/logout', {})).status, 403);
  // Comprueba que una simple visita GET no puede ejecutar el cierre de sesión y devuelve 404.
  assert.equal((await client.request('/logout')).status, 404);
// Termina y registra la prueba de protección CSRF de las acciones del usuario.
});

// Define una prueba de la pantalla privada cuando cambian o desaparecen los datos de su usuario.
test('inicio escapa datos del usuario y revoca acceso si se elimina la cuenta', async (t) => {
  // Prepara el servidor y el repositorio que esta prueba podrá modificar directamente.
  const { users, browser } = await fixture(t);
  // Crea una cuenta válida con un hash real antes de comprobar su sesión.
  await users.create({ usuario: 'ana', passwordHash: await hashPassword(PASSWORD) });
  // Crea el cliente que iniciará sesión como la cuenta de preparación.
  const client = browser();
  // Envía el formulario de login para abrir una sesión válida antes de alterar los datos.
  const login = await client.request('/login', {
    // Incluye las credenciales correctas de la cuenta creada al principio de la prueba.
    usuario: 'ana', contrasena: PASSWORD,
    // Obtiene un token CSRF de la sesión de este cliente para que el formulario sea aceptado.
    _csrf: await client.token('/login'),
  // Termina los campos y espera la respuesta del login.
  });
  // Confirma que las credenciales fueron aceptadas mediante la redirección esperada.
  assert.equal(login.status, 303);
  // Simula un valor peligroso ya almacenado para comprobar que la plantilla también escapa datos del repositorio.
  users.rows[0].usuario = '<script>alert(1)</script>';
  // Visita la pantalla privada después de cambiar el nombre guardado.
  const home = await client.request('/inicio');
  // Comprueba que la página sigue respondiendo correctamente al usuario autenticado.
  assert.equal(home.status, 200);
  // Comprueba que el nombre no se inserta como una etiqueta script ejecutable.
  assert.ok(!home.html.includes('<script>alert(1)</script>'));
  // Comprueba que la etiqueta aparece convertida en entidades HTML para mostrarse como texto.
  assert.match(home.html, /&lt;script&gt;/);
  // Vacía el repositorio para simular que la cuenta fue eliminada mientras su sesión seguía abierta.
  users.rows.length = 0;
  // Intenta abrir otra vez la pantalla privada conservando la cookie de esa cuenta eliminada.
  const revoked = await client.request('/inicio');
  // Exige una redirección en lugar de permitir seguir utilizando la sesión.
  assert.equal(revoked.status, 303);
  // Exige que el destino sea el login, porque ya no existe una cuenta válida para esa sesión.
  assert.equal(revoked.location, '/login');
// Termina y registra la prueba de escape del saludo y revocación de acceso.
});
