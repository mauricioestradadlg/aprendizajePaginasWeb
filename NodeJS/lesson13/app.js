// ============================================================
// API REST con Express.js que expone información de cursos
// (programación y matemáticas). Los datos vienen de un módulo
// local (cursos.js) y se consultan mediante rutas GET, con
// filtros por lenguaje, tema y nivel.
// ============================================================

// Importa el framework Express y crea la aplicación (el servidor)
const express = require('express');
const app = express();

// Importa el objeto con los datos de los cursos desde otro archivo
// (desestructuración: toma solo la propiedad "infoCursos" del módulo)
const {infoCursos} = require('./cursos.js');
// Imprime los datos en consola al iniciar (útil para depurar)
console.log(infoCursos);


// ------------------------------------------------------------
// ROUTER de programación
// Un Router agrupa rutas relacionadas bajo un mismo prefijo.
// ------------------------------------------------------------
const routerProgramacion = express.Router();
// Monta el router: todas sus rutas empiezan con /api/cursos/programacion
app.use('/api/cursos/programacion', routerProgramacion);

// Ruta dentro del router: devuelve cursos filtrados por lenguaje.
// OJO: como el router ya está montado en /api/cursos/programacion,
// esta ruta en realidad responde en
// /api/cursos/programacion/api/cursos/programacion/:lenguaje (ver notas al final).
routerProgramacion.get('/api/cursos/programacion/:lenguaje', (req, res) => {
   // Lee el parámetro dinámico de la URL (ej. "python")
   const lenguaje = req.params.lenguaje;
   // Filtra los cursos de programación cuyo lenguaje coincida
   const resultados = infoCursos.programacion.filter(curso => curso.lenguaje === lenguaje);

   // Si no hay coincidencias, responde con error 404 (no encontrado)
   if(resultados.length === 0){
      return res.status(404).send("No se encontraron cursos de " + lenguaje);
   }

   // Si hay resultados, los envía convertidos a texto JSON
   res.send(JSON.stringify(resultados));
});


// ------------------------------------------------------------
// RUTAS PRINCIPALES
// ------------------------------------------------------------

// Ruta raíz: mensaje simple para comprobar que el servidor funciona
app.get('/', (req, res) => {
   res.send('Servidor con Express.js');
});

// Devuelve TODOS los cursos (programación y matemáticas)
app.get('/api/cursos', (req, res) => {
  res.send(JSON.stringify(infoCursos));
});

// Devuelve todos los cursos de programación
app.get('/api/cursos/programacion', (req, res) => {
  res.send(JSON.stringify(infoCursos.programacion));
});

// Devuelve todos los cursos de matemáticas
app.get('/api/cursos/matematicas', (req, res) => {
  res.send(JSON.stringify(infoCursos.matematicas));
});

// Cursos de matemáticas filtrados por tema (ej. /api/cursos/matematicas/calculo)
app.get('/api/cursos/matematicas/:tema', (req, res)=> {
    // Obtiene el tema desde la URL
    const tema = req.params.tema;
    // Filtra los cursos cuyo tema coincida
    const resultados = infoCursos.matematicas.filter(curso =>
    curso.tema === tema);
    // 404 si no hay ninguno
    if(resultados.length === 0){
    return res.status(404).send('No se encontraron cursos de ' + tema);
   }

   // Responde con los cursos encontrados
   res.send(JSON.stringify(resultados));

});

// Cursos de programación filtrados por lenguaje
// (ej. /api/cursos/programacion/python).
// Está duplicada: ya existe una ruta igual dentro del router.
app.get('/api/cursos/programacion/:lenguaje', (req, res) => {
   const lenguaje = req.params.lenguaje;
   const resultados = infoCursos.programacion.filter(curso => curso.lenguaje === lenguaje);

   if(resultados.length === 0){
      return res.status(404).send("No se encontraron cursos de " + lenguaje);
   }

   res.send(JSON.stringify(resultados));
});

// Cursos de programación filtrados por lenguaje Y nivel
// (ej. /api/cursos/programacion/python/basico)
app.get('/api/cursos/programacion/:lenguaje/:nivel', (req, res) => {
   // Lee ambos parámetros de la URL
   const lenguaje = req.params.lenguaje;
   const nivel = req.params.nivel;
   // Filtra: el curso debe cumplir lenguaje Y nivel
   const resultados = infoCursos.programacion.filter( curso => curso.lenguaje === lenguaje && curso.nivel === nivel);

   // 404 si no hay coincidencias
   if (resultados.length === 0){
      return res.status(404).send('No se encontraron cursos de ' + lenguaje + ' de nivel ' + nivel);
   }

   // Parámetro opcional de query string: ?ordenar=vistas
   // Si viene, ordena los resultados de mayor a menor número de vistas
   if (req.query.ordenar === 'vistas'){
      return
      res.send(JSON.stringify(resultados.
      sort((a, b) => b.vistas - a.vistas)));
   }

   // Sin ordenar, responde con los resultados tal cual
   res.send(JSON.stringify(resultados));
});

// ------------------------------------------------------------
// ARRANQUE DEL SERVIDOR
// ------------------------------------------------------------
// Usa el puerto definido en la variable de entorno PORT (útil al
// desplegar en un hosting) o el 3000 por defecto en local
const puerto = process.env.PORT || 3000;

// Pone el servidor a escuchar peticiones y avisa por consola
app.listen(puerto, ()=> {
   console.log('El servidor esta en el puerto ' + puerto)
});