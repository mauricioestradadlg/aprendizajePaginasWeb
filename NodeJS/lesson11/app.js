
/*

En este programa de JS, basicamente se crea un servidor que al entrar
al enlace principal, nos muestra un mensaje de bienvenida, y al entrar a los subdominios
te enseña la lista de las materias guardadas en el servidor, pero tambien si te diriges a un
path especifico del subdominio inicial, puedes filtrar las materias que sean tanto de matematicas
como de computacion

*/

const http = require('http');
const cursos = require('./cursos');


const servidor = http.createServer((req, res) => {
   const {method} = req;

   switch(method){
     case 'GET':
       return manejarSolicitudGET(req, res);
     default:
       console.log('El método usado no puede ser manejado en el servidor: ' + method);
    }
});

function manejarSolicitudGET(req, res){
   const path = req.url;
   if (path === '/'){
   res.statusCode = 200;
   res.end('Servidor desarrollado con Node JS')
}else if (path === '/cursos'){
 res.statusCode = 200;
 res.end(JSON.stringify(cursos.infoCursos));}
 else if (path === '/cursos/programacion'){
 res.statusCode = 200;
 res.end(JSON.stringify(cursos.infoCursos.programacion));
}
 else if (path === '/cursos/matematicas'){
 res.statusCode = 200;
 res.end(JSON.stringify(cursos.infoCursos.matematicas));
}

res.statusCode = 404;
res.end('El recurso solicitado no se encuentra en el servidor')
}

const puerto = 3000;

servidor.listen(puerto, () => {
   console.log('El servidor esta escuchando en el puerto ' + puerto)
});