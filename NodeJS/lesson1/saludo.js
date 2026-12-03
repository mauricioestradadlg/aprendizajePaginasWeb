'Algoritmo para exportar funciones en NodeJS'

function saludar (nombre){
    return 'Hola ' + nombre + '!';
}

function greeting(){
    return "Hello World!";
}

'export default funcion -> Solo para exportar 1 sola funcion'
module.exports = {greeting, saludar}; 'Para exportar varias funciones '