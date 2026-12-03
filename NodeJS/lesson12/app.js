/*

Nodemon: es una herramienta que reinicia un app de node js
cuando se detecta un cambio en el codigo sin que tengas que 
reiniciar a mano el servidor para ver los cambios reflejados

Comando para instalar nodemon: npm install -g nodemon

*/

const http = require('http');

const servidor = http.createServer((req, res) => {
  res.end('Hola Mauricio');
})

const puerto = 3000;

servidor.listen(puerto, () => {
   console.log('El servidor esta escuchando en el puerto ' + puerto)
});