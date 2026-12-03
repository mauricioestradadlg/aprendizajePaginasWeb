// Reto 10 (JavaScript) Impuestos

//Ingreso Bruto = Dinero acumulado antes de impuestos y gastos

//Ingreso Neto = Dinero acumulado despues de impuestos y gastos

let sales = parseFloat(window.prompt("Cuanto vendiste en el año: "));

let costoVenta = parseFloat(window.prompt("Cuanto te costo producir lo que vendiste: "));

let margenBruto = sales - costoVenta;
let porcentajeMB = (margenBruto/sales) * 100;

console.log("Tu margen bruto es de: $" +margenBruto);
console.log("\n");
console.log("Tu porcentaje de Margen Bruto: " +porcentajeMB + "%");
console.log("\n");

let costoOperativo = parseFloat(window.prompt("De cuanto fueron tus gastos operativos: "));

let ingresoOperativo = margenBruto - costoOperativo;
let porcentajeIO = (ingresoOperativo/sales) * 100;

console.log("Tu ingreso operativo es de: $" + ingresoOperativo);
console.log("\n");
console.log("Tu porcentaje de Ingreso Operativo: " +porcentajeIO + "%");
console.log("\n");

impuestos = 0.15;
isr = impuestos * ingresoOperativo;

console.log("Porcentaje de Impuestos: " + (impuestos*100) + "%");
console.log("Debes pagar: $" +isr +" en impuestos sobre tus ganancias operativas");
console.log("\n");

ingresoNeto = ingresoOperativo - isr;
porcentajeIN = (ingresoNeto/sales) * 100;

console.log("Tu ingreso neto es de: $" + ingresoNeto);
console.log("\n");
console.log("Tu porcentaje de Ingreso Neto: " +porcentajeIN + "%");
console.log("\n");