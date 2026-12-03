
function mostrarTema(tema) {
    console.log("Estoy aprendiendo sobre " + tema);
}

function multiplicar(a, b) {
    console.log(a * b);
}

'mostrarTema("Node JS");'

'Se termina de ejecutar en 3 segundos y se pasa solo 1 argumento'
'setTimeout(mostrarTema, 3000, "Node JS");  '

'Se termina de ejecutar en 5 segundos y se pasan 2 argumentos'
'setTimeout(multiplicar, 5000, 5, 10);'

'console.log("Before setImmediate");'
'setImmediate(mostrarTema, "Node JS");'
'console.log("After setImmediate");'

'Se ejecuta cada segundo el mensaje infinitamente'
'setInterval(mostrarTema, 1000, "Node JS");'

'se ejecuta cada 0.5 segundos infinitamente'
setInterval(multiplicar, 500, 5, 10);