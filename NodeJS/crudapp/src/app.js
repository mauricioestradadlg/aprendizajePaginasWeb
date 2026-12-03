// Este archivo construye la aplicación Express: configuración, middleware, rutas y respuestas EJS.
// Comparado con Django, reúne partes de settings.py, urls.py y views.py; el acceso SQL vive en otro módulo.
// Carga node:path con require, el sistema de módulos CommonJS; recuerda a un import de Python.
const path = require('node:path');
// Extrae de crypto las funciones para generar bytes seguros y comparar valores sin detenerse en la primera diferencia.
const { randomBytes, timingSafeEqual } = require('node:crypto');
// Importa Express, que recibe solicitudes HTTP y organiza rutas y respuestas, parte del trabajo de Django.
const express = require('express');
// Importa el middleware de sesiones: el servidor conserva los datos y el navegador recibe un identificador.
const session = require('express-session');
// Importa Helmet para configurar cabeceras que restringen ciertos comportamientos del navegador.
const helmet = require('helmet');
// Importa rateLimit con el alias makeRateLimit para diferenciar la función del parámetro booleano posterior.
const { rateLimit: makeRateLimit } = require('express-rate-limit');
// Importa funciones locales para generar y verificar hashes y un hash ficticio para usuarios inexistentes.
const { hashPassword, verifyPassword, DUMMY_HASH } = require('./passwords');

// Define el nombre de la cookie que transportará el identificador firmado de la sesión.
const cookieName = 'crudapp.sid';
// Permite de 3 a 50 letras o números Unicode, puntos, guiones y guiones bajos; u activa el tratamiento Unicode.
const usernamePattern = /^[\p{L}\p{N}_.-]{3,50}$/u;
// Convierte el callback de regenerate en una Promise para poder usar await: req es la solicitud, resolve indica éxito y reject propaga errores.
const regenerate = req => new Promise((resolve, reject) => req.session.regenerate(error => error ? reject(error) : resolve()));
// Envuelve el guardado de sesión en una Promise para poder esperar antes de redirigir.
const saveSession = req => new Promise((resolve, reject) => req.session.save(error => error ? reject(error) : resolve()));
// Envuelve la eliminación de sesión en una Promise para esperar a que termine el cierre de sesión.
const destroySession = req => new Promise((resolve, reject) => req.session.destroy(error => error ? reject(error) : resolve()));

// Recibe un objeto y extrae sus opciones: permite inyectar users, exige sessionSecret y activa rateLimit por defecto; = {} cubre una llamada sin argumentos.
function createApp({ users, sessionSecret, rateLimit = true } = {}) {
  // Comprueba que el secreto de firma sea un string de al menos 32 caracteres; || significa «o».
  if (typeof sessionSecret !== 'string' || sessionSecret.length < 32) {
    // Lanza una excepción con instrucciones de configuración y detiene la creación de la aplicación.
    throw new Error('Configura SESSION_SECRET con al menos 32 caracteres. Ejecuta npm run db:init.');
  // Termina la validación del secreto; el resto solo se ejecutará con un valor aceptable.
  }
  // Carga el repositorio SQL si no se recibió uno; ||= asigna únicamente cuando el valor actual es falso o inexistente.
  users ||= require('./users');
  // Crea la instancia de Express que configuraremos y devolveremos.
  const app = express();
  // Desactiva la cabecera que anunciaría el uso de Express.
  app.disable('x-powered-by');
  // Selecciona EJS como motor de plantillas, equivalente a los templates elegidos en Django.
  app.set('view engine', 'ejs');
  // Localiza views desde __dirname, la carpeta de este módulo; path.join construye una ruta independiente del directorio de ejecución.
  app.set('views', path.join(__dirname, '..', 'views'));
  // Registra Helmet con app.use; los middleware se ejecutan en el orden en que se registran.
  app.use(helmet({
    // La aplicación se sirve por HTTP exclusivamente en el equipo local.
    // Desactiva HSTS para no ordenar al navegador que fuerce HTTPS en esta aplicación local servida por HTTP.
    strictTransportSecurity: false,
    // Conserva HTTP local y permite enviar formularios solo al mismo origen mediante la política de contenido.
    contentSecurityPolicy: { directives: { 'upgrade-insecure-requests': null, 'form-action': ["'self'"] } }
  // Cierra las opciones de Helmet y registra el middleware resultante.
  }));
  // Sirve archivos de public, como styles.css; index:false evita sustituir las rutas con un index estático.
  app.use(express.static(path.join(__dirname, '..', 'public'), { index: false }));
  // Convierte formularios URL-encoded en req.body, acepta campos simples y limita el cuerpo a 4 KB.
  app.use(express.urlencoded({ extended: false, limit: '4kb' }));
  // Registra las sesiones con su almacén en memoria predeterminado para este ejercicio local; SQL almacena los usuarios por separado.
  app.use(session({
    // Usa el nombre definido arriba para la cookie de sesión.
    name: cookieName,
    // Firma el identificador con el secreto recibido para detectar alteraciones; no cifra los datos ni las contraseñas.
    secret: sessionSecret,
    // Evita guardar de nuevo una sesión cuyo contenido no cambió.
    resave: false,
    // Evita guardar sesiones nuevas que ningún middleware haya modificado.
    saveUninitialized: false,
    // Configura una cookie inaccesible desde JavaScript, SameSite lax, admitida sobre HTTP local y con una hora de duración en milisegundos.
    cookie: { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 60 * 60 * 1000 }
  // Cierra las opciones de express-session y registra su middleware antes de las rutas.
  }));
  // Añade un middleware común: req es la solicitud, res la respuesta y next permite continuar, similar al flujo de middleware en Django.
  app.use((req, res, next) => {
    // Pide al navegador no almacenar estas respuestas, incluidas las páginas de sesión.
    res.set('Cache-Control', 'no-store');
    // Crea el token CSRF solo si falta en la sesión: convierte 32 bytes aleatorios en 64 caracteres hexadecimales.
    req.session.csrfToken ||= randomBytes(32).toString('hex');
    // Expone el token a EJS mediante res.locals, parte del contexto de las plantillas para esta solicitud.
    res.locals.csrfToken = req.session.csrfToken;
    // Inicializa error en null para que las plantillas puedan comprobarlo aunque la ruta no envíe un mensaje.
    res.locals.error = null;
    // Inicializa success en null como valor predeterminado del mensaje de confirmación.
    res.locals.success = null;
    // Prepara el usuario vacío del formulario; la contraseña nunca se incorpora al contexto que vuelve al navegador.
    res.locals.values = { usuario: '' };
    // Continúa al siguiente middleware o ruta; omitir next sin responder dejaría pendiente la solicitud.
    next();
  // Termina y registra el middleware que prepara caché, CSRF y contexto compartido.
  });

  // Define la comprobación CSRF explícita, con una función comparable a CsrfViewMiddleware de Django.
  const csrf = (req, res, next) => {
    // Lee el campo oculto _csrf del formulario; ?. devuelve undefined si req.body no existe.
    const token = req.body?._csrf;
    // Rechaza un token que no sea texto de 64 caracteres hexadecimales; || evita seguir evaluando cuando el formato ya es inválido.
    if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token) ||
        // Completa la condición comparando buffers del token recibido y el token de sesión, de igual longitud, en tiempo constante.
        !timingSafeEqual(Buffer.from(token), Buffer.from(req.session.csrfToken))) {
      // Devuelve HTTP 403 y renderiza error.ejs; return impide ejecutar el resto del middleware.
      return res.status(403).render('error', {
        // Añade el título del error al objeto de contexto que recibe EJS.
        title: 'Formulario vencido',
        // Añade al contexto la instrucción para reenviar un formulario válido.
        message: 'Regresa al inicio de sesión y vuelve a enviar el formulario.'
      // Cierra el contexto y la llamada que responde con la página de error.
      });
    // Termina la rama que rechaza el token CSRF incorrecto.
    }
    // Permite continuar únicamente después de superar las comprobaciones del token.
    next();
  // Termina la función csrf y la asignación a su constante para reutilizarla en las rutas.
  };
  // Restringe login y registro a visitantes: si hay userId redirige con 303 a inicio; en otro caso next permite continuar.
  const onlyGuests = (req, res, next) => req.session.userId ? res.redirect(303, '/inicio') : next();
  // Construye un limitador cuando rateLimit es true; el operador ternario seleccionará una alternativa sin límite cuando sea false.
  const attemptLimit = rateLimit ? makeRateLimit({
    // Define una ventana de 15 minutos en milisegundos para contar solicitudes por dirección IP.
    windowMs: 15 * 60 * 1000,
    // Permite hasta 20 solicitudes contabilizadas dentro de esa ventana.
    limit: 20,
    // Descuenta solicitudes con respuestas exitosas para que los accesos correctos no consuman el límite.
    skipSuccessfulRequests: true,
    // Emite cabeceras RateLimit en formato draft-8 para informar del límite al cliente.
    standardHeaders: 'draft-8',
    // Desactiva las cabeceras antiguas X-RateLimit para no duplicar formatos.
    legacyHeaders: false,
    // Define la respuesta al superar el límite: estado HTTP 429 y la plantilla de error.
    handler: (req, res) => res.status(429).render('error', {
      // Proporciona el título y el mensaje que explican cuánto esperar.
      title: 'Demasiados intentos', message: 'Espera 15 minutos antes de volver a intentarlo.'
    // Cierra el contexto y la llamada a render del limitador.
    })
  // Termina la configuración; si rateLimit está desactivado, elige un middleware que solo llama a next.
  }) : (req, res, next) => next();

  // Registra GET / y redirige según la sesión; app.get reúne la asociación de urls.py y un manejador parecido a una vista de Django.
  app.get('/', (req, res) => res.redirect(303, req.session.userId ? '/inicio' : '/login'));
  // Registra GET /login: ejecuta onlyGuests y después renderiza login.ejs con contexto adicional.
  app.get('/login', onlyGuests, (req, res) => res.render('login', {
    // Lee registrado de la query string, como request.GET en Django; si vale 1 muestra la confirmación del registro.
    success: req.query.registrado === '1' ? 'Cuenta creada. Ya puedes iniciar sesión.' : null
  // Cierra el contexto y termina de registrar la ruta GET de login.
  }));
  // Registra GET /registro para visitantes y renderiza registro.ejs con los valores compartidos de res.locals.
  app.get('/registro', onlyGuests, (req, res) => res.render('registro'));

  // Registra POST /registro con filtros previos; async permite esperar hashing y SQL mediante await.
  app.post('/registro', onlyGuests, csrf, attemptLimit, async (req, res) => {
    // Obtiene y limpia el usuario del formulario: acepta solo texto y quita espacios extremos, parecido a validar un campo de request.POST.
    const usuario = typeof req.body.usuario === 'string' ? req.body.usuario.trim() : '';
    // Lee la contraseña sin recortarla para no cambiar el valor que se protegerá.
    const password = req.body.contrasena;
    // Prepara el usuario que se conservará si hay errores; { usuario } abrevia { usuario: usuario }.
    const values = { usuario };
    // Comprueba el formato del usuario y también su longitud en unidades UTF-16 antes de consultar SQL.
    if (!usernamePattern.test(usuario) || usuario.length > 50) {
      // Responde HTTP 400 y vuelve a mostrar el registro con el usuario introducido y el mensaje de validación.
      return res.status(400).render('registro', { values, error: 'El usuario debe tener de 3 a 50 letras, números, puntos, guiones o guiones bajos.' });
    // Termina la validación del usuario; las siguientes líneas requieren un nombre aceptable.
    }
    // Exige una contraseña de 8 a 128 unidades UTF-16 y rechaza valores formados solo por espacios, sin cambiar la contraseña original.
    if (typeof password !== 'string' || password.length < 8 || password.length > 128 || !password.trim()) {
      // Responde HTTP 400 con el mensaje de contraseña inválida; no devuelve la contraseña al navegador.
      return res.status(400).render('registro', { values, error: 'La contraseña debe tener de 8 a 128 caracteres y no puede contener solo espacios.' });
    // Termina la validación de contraseña antes de intentar crear la cuenta.
    }
    // Abre un try para convertir el error esperado de usuario duplicado en un mensaje comprensible.
    try {
      // Espera primero al hash y luego inserta usuario y hash mediante el repositorio; SQL nunca recibe aquí la contraseña original.
      await users.create({ usuario, passwordHash: await hashPassword(password) });
    // Captura errores de hashing o creación, como un bloque except en Python.
    } catch (error) {
      // Reconoce el código que el repositorio usa para un nombre de usuario ya registrado.
      if (error.code === 'DUPLICATE_USER') {
        // Devuelve HTTP 409 por conflicto y permite elegir otro usuario sin perder el nombre escrito.
        return res.status(409).render('registro', { values, error: 'Ese nombre de usuario ya está registrado.' });
      // Termina el tratamiento específico del nombre duplicado.
      }
      // Propaga cualquier otro error al middleware global; Express 5 recoge el rechazo del manejador async.
      throw error;
    // Termina el bloque try/catch que crea la cuenta.
    }
    // Tras registrar, redirige con 303 al login para que el navegador haga un GET y no repita el POST al recargar.
    res.redirect(303, '/login?registrado=1');
  // Termina el manejador asíncrono y el registro de POST /registro.
  });

  // Registra POST /login con controles de visitante, CSRF e intentos antes de verificar credenciales.
  app.post('/login', onlyGuests, csrf, attemptLimit, async (req, res) => {
    // Normaliza el usuario recibido aceptando texto y eliminando espacios extremos.
    const usuario = typeof req.body.usuario === 'string' ? req.body.usuario.trim() : '';
    // Obtiene la contraseña sin transformarla para compararla exactamente con el hash guardado.
    const password = req.body.contrasena;
    // Define una respuesta 401 genérica para no revelar si falló el nombre de usuario o la contraseña.
    const invalid = () => res.status(401).render('login', { values: { usuario }, error: 'Usuario o contraseña incorrectos.' });
    // Descarta formatos inválidos antes de consultar SQL; return invalid() responde y termina este intento.
    if (!usernamePattern.test(usuario) || usuario.length > 50 || typeof password !== 'string' || !password.length || password.length > 128) return invalid();
    // Espera al repositorio para obtener el usuario de SQL Server; await obtiene el resultado de una Promise.
    const user = await users.findByUsername(usuario);
    // Verifica contra el hash real o uno ficticio si falta el usuario; ?. evita acceder a propiedades de un valor inexistente.
    const valid = await verifyPassword(password, user?.passwordHash || DUMMY_HASH);
    // Devuelve el error genérico si la cuenta no existe o la contraseña no coincide.
    if (!user || !valid) return invalid();
    // Renueva el identificador de sesión tras autenticar para no reutilizar el identificador anterior al login.
    await regenerate(req);
    // Asocia el ID del usuario a la sesión, parecido a guardar la identidad autenticada en request.session de Django.
    req.session.userId = user.id;
    // Genera un nuevo token CSRF para la sesión recién regenerada.
    req.session.csrfToken = randomBytes(32).toString('hex');
    // Espera al guardado de los cambios de sesión antes de redirigir.
    await saveSession(req);
    // Redirige con HTTP 303 al inicio privado cuando las credenciales son válidas.
    res.redirect(303, '/inicio');
  // Termina el manejador de autenticación y el registro de POST /login.
  });

  // Registra GET /inicio; esta vista privada comprobará dentro del manejador si existe una sesión autenticada.
  app.get('/inicio', async (req, res) => {
    // Si falta userId, devuelve al visitante al login; cumple aquí el papel de una restricción como login_required.
    if (!req.session.userId) return res.redirect(303, '/login');
    // Consulta los datos públicos por ID para comprobar que la cuenta de la sesión todavía existe.
    const user = await users.findPublicById(req.session.userId);
    // Abre la rama que trata una sesión cuyo usuario ya no está en la base de datos.
    if (!user) {
      // Espera a que se elimine la sesión del servidor para invalidar esa autenticación.
      await destroySession(req);
      // Pide al navegador borrar la cookie con las mismas opciones relevantes con las que se creó.
      res.clearCookie(cookieName, { path: '/', httpOnly: true, sameSite: 'lax', secure: false });
      // Termina esta solicitud redirigiendo al login después de descartar la sesión inválida.
      return res.redirect(303, '/login');
    // Termina el tratamiento del usuario inexistente.
    }
    // Renderiza inicio.ejs con usuario en el contexto; recuerda a render(request, plantilla, contexto), sumado a los valores de res.locals.
    res.render('inicio', { usuario: user.usuario });
  // Termina el manejador y el registro de GET /inicio.
  });
  // Registra la salida como POST protegido por CSRF; un enlace GET no ejecuta directamente el cierre de sesión.
  app.post('/logout', csrf, async (req, res) => {
    // Espera a que se elimine la sesión guardada en el servidor.
    await destroySession(req);
    // Borra también la cookie del navegador para completar el cierre de sesión.
    res.clearCookie(cookieName, { path: '/', httpOnly: true, sameSite: 'lax', secure: false });
    // Redirige al login después de salir.
    res.redirect(303, '/login');
  // Termina el manejador de salida y el registro de POST /logout.
  });
  // Añade una respuesta 404 después de las rutas para solicitudes que ningún manejador anterior haya atendido.
  app.use((req, res) => res.status(404).render('error', {
    // Define título y mensaje de página inexistente en el contexto EJS.
    title: 'Página no encontrada', message: 'La página que buscas no existe.'
  // Cierra el contexto y registra el middleware de página no encontrada.
  }));
  // Registra el middleware de errores; Express reconoce sus cuatro parámetros y le entrega los fallos propagados.
  app.use((error, req, res, next) => {
    // Si ya se enviaron cabeceras, delega el error con next para no intentar responder dos veces.
    if (res.headersSent) return next(error);
    // Detecta formularios que superan el límite del cuerpo y devuelve HTTP 413 con la plantilla de error.
    if (error.type === 'entity.too.large') return res.status(413).render('error', {
      // Explica cómo corregir un formulario demasiado grande.
      title: 'Formulario demasiado grande', message: 'Revisa la longitud de los datos e inténtalo otra vez.'
    // Cierra el contexto y la respuesta específica del formulario excesivo.
    });
    // Escribe solo el código o nombre del error en consola, sin imprimir contraseñas ni detalles completos de conexión.
    console.error('No se pudo procesar la solicitud:', error.code || error.name || 'ERROR');
    // Devuelve HTTP 503 y prepara la plantilla de error para una operación que el servidor no pudo completar.
    res.status(503).render('error', {
      // Define el título de indisponibilidad temporal del servicio.
      title: 'Servicio no disponible',
      // Añade una instrucción visible para revisar la conexión sin mostrar errores internos de SQL Server.
      message: 'No se pudo completar la operación. Comprueba la conexión con SQL Server e inténtalo de nuevo.'
    // Cierra el contexto y envía la respuesta de servicio no disponible.
    });
  // Termina y registra el middleware global de errores después de todas las rutas.
  });
  // Devuelve la aplicación configurada para que el arranque abra el puerto o las pruebas puedan usarla.
  return app;
// Termina createApp; abrir el puerto pertenece al archivo de arranque, no a esta fábrica.
}

// Exporta createApp mediante CommonJS para importarla con require desde el arranque y las pruebas.
module.exports = { createApp };
