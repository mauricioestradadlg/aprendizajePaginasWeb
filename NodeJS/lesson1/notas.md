





**Modulo:** Es una funcionalidad que esta implementada en uno

o varios archivos y puede reutilizarse en el programa



**Ventajas:** Evitar repetir codigo, es mas facil encontrar bugs y corregirlos



**ejemplo:** Creas una funcion para hacer un calculo especifico que forma parte de una regla de negocio y exportas esa funcion como un modulo para usarlo en otro requerimeinto en el programa sin escribir mas lineas de codigo





// calculos.js

function calcularTotal(items) {

&#x20; const subtotal = items.reduce((s, i) => s + i.precio \* i.cantidad, 0);

&#x20; return subtotal \* 1.16;

}



function aplicarDescuento(total, porcentaje) {

&#x20; return total - total \* (porcentaje / 100);

}



module.exports = { calcularTotal, aplicarDescuento };

