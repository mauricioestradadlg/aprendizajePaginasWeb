
const EventEmitter = require('events');

const emisorProductos = new EventEmitter(); 'Instancia de la clase EventEmitter'

'Registra un listener para cuando haya una compra en el sistema'
'El listener es una funcion que espera a que pase un evento, ejemplo: registro de una compra'
emisorProductos.on('compra', (total, productos) => {
   console.log(`Se realizo una compra por $${total} dolares`);
    console.log(`Numero de productos comprados: ${productos}`);
});

'El emit es el evento que ya ocurrio en el sistema, en este caso una compra'
emisorProductos.emit('compra', 500, 10);