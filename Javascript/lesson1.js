/* Dato de Salida*/ 
console.log("Hello World");
console.log("\n");

/*Alerta de JS*/ 
window.alert("Alerta de Javascript");

// Comentario individual


// Titulo de HTML personalizado con Javascript
document.getElementById("titulo").textContent = "Hola Mundo";

// Parrafo de HTML personalizado con Javascript
document.getElementById("parrafo").textContent = "Parrafo creado desde Javascript";


// Variables en Javascript

/*

-Double
-Int
-String
-Boolean
-Char

*/


let myDouble = 1.5;
let myInt = 10;
let myString = "Hola Mundo";
let myBoolean = true;

//No existe el char en Javascript, se reemplaza con Strings

console.log( "Variable Double: " + myDouble);
console.log("\n");
console.log("Variable Int: " + myInt);
console.log("\n");
console.log("Variable String: " + myString);
console.log("\n");
console.log("Variable Booleana: " + myBoolean);
console.log("\n");



//Imprimir variables declaradas en la pagina de HTML

document.getElementById("pp1").textContent = "Variable Double: " + myDouble;
document.getElementById("pp2").textContent = "Variable Int: " + myInt;
document.getElementById("pp3").textContent = "Variable String: " + myString;
document.getElementById("pp4").textContent = "Variable Booleana: " + myBoolean;