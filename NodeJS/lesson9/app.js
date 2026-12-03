/*

En este programa haces peticiones HTTP al servidor que en este caso
seria mi PC, primero la consola te indica que el servidor esta escuchando en el puerto 3000,
y cuando entras al enlace de localhost se imprime un "Hola Mundo" en el navegador que seria
la respuesta por parte del servidor y cada vez que entras tambien se imprime en la consola
que hay una solicitud nueva.

*/

const http = require('http');

const servidor = http.createServer((req, res) =>{
      console.log('Solicitud nueva');
      console.log(req.url);
      console.log(req.method);
      console.log(req.statusCode);
      res.end('Hola Mundo');
});

const puerto = 3000;

servidor.listen(puerto, () => {
   console.log('El servidor esta escuchando en el puerto http://localhost:' + puerto);
});