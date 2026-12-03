/*

Este programa basicamente ejecuta una orden de compra de una taza principalmente,
pero fuera de ese flujo principal se ejecuta la funcion asincrona que procesa el
pedido de un lapiz

 */


// Recibe el nombre de un producto y devuelve una promesa.
// La Promise espera 2 segundos y luego se resuelve si el producto es "taza";
// para cualquier otro producto, se rechaza con un mensaje de error.
function ordenarProducto(producto) {
  return new Promise(
    // El constructor de Promise ejecuta esta función inmediatamente.
    // `resolve` completa la Promise con éxito y `reject` la completa con error.
    (resolve, reject) => {
      console.log('Ordenando ' + producto + ' de la tienda');

      setTimeout(
        // Este callback se ejecuta después de 2 segundos y decide si la promesa
        // se resuelve o se rechaza según el producto recibido.
        () => {
          if (producto === 'taza') {
            resolve('Ordenando una taza para tomar cafe');
          } else {
            reject('Este producto no esta disponible en la tienda');
          }
        },
        2000
      );
    }
  );
}

// Recibe la respuesta de ordenarProducto y devuelve otra promesa
// Muestra la respuesta, espera 4 segundos y después confirma que el pedido
// fue procesado.
function procesarPedido(respuesta) {
  return new Promise(
    // Esta función se ejecuta inmediatamente al crear la promesa
    // En este caso solo recibe `resolve` porque no se contempla un rechazo.
    resolve => {
      console.log('Procesando respuesta...');
      console.log('La respuesta fue: ', respuesta);

      setTimeout(
        // Este callback se ejecuta después de 4 segundos y resuelve la promesa
        // con el mensaje de confirmación.
        () => {
          resolve('Gracias por tu compra, disfrutalo :D');
        },
        4000
      );
    }
  );
}

ordenarProducto('taza')
  .then(
    // Se ejecuta cuando ordenarProducto se resuelve. Recibe su resultado,
    // lo muestra y devuelve la promesa de procesarPedido para que la cadena
    // espere a que el procesamiento termine.
    respuesta => {
      console.log('Respuesta recibida');
      console.log(respuesta);
      return procesarPedido(respuesta);
    }
  )
  .then(
    // Se ejecuta cuando procesarPedido se resuelve. Recibe y muestra
    // el mensaje final de confirmación.
    respuestaProcesada => {
      console.log(respuestaProcesada);
    }
  )
  .catch(
    // Se ejecuta si ordenarProducto o procesarPedido rechaza su promesa,
    // o si ocurre un error en alguno de los callbacks anteriores.
    error => {
      console.log(error);
    }
  );

// Hace el mismo flujo de pedido usando async/await.
// Espera el resultado de ordenarProducto y luego el de procesarPedido.
// Si cualquiera de esas operaciones falla, el catch recibe el error.
async function realizarPedido(producto) {
  try {
    const respuesta = await ordenarProducto(producto);
    console.log('Respuesta recibida');
    console.log(respuesta);

    const respuestaProcesada = await procesarPedido(respuesta);
    console.log(respuestaProcesada);
  } catch (error) {
    console.log(error);
  }
}

// Inicia otro pedido. Como "lapiz" no coincide con "taza",
// ordenarProducto rechaza la promesa y el catch de realizarPedido muestra el error.
realizarPedido('lapiz');