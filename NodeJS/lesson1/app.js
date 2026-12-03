'Aqui importamos el modulo del archivo saludo.js'

const { greeting, saludar } = require('./saludo');

console.log(greeting());
console.log(saludar('Mauricio'));