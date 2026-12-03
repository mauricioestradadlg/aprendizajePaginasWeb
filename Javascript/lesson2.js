// Datos de Entrada en Javascript


// Consola

//Dato de entrada Consola
let nombre = window.prompt("Cual es tu nombre: ");

//Dato de Salida Consola
console.log("Hola " + nombre);


// HTML

let name;

document.getElementById("enviar").onclick = function()
{
    //Dato de entrada HTML
    name = document.getElementById("entrada").value; 

    //Dato de salida en Consola desde HTML
    console.log("\n"); 
    console.log("Hola " + name);

    //Dato de salida HTML
    document.getElementById("salida").textContent = "Hola " + name;
}