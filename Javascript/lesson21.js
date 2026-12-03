//Lesson 21 JavaScript (CallBacks)


/*

Los callBacks son funciones que se pasan
como argumento a otra funcion

*/

//Ejemplos con Strings

function hola(callback){
    console.log("Hola");
    callback();
}

function goodBye(){
    console.log("GoodBye");
}

function adios(){
    console.log("Adios");
}

function hello(){
    console.log("Hello");
}

hola(goodBye);

console.log("\n");

hello(adios());

//Ejemplos con Numeros

function suma(callBack, x, y){

    let resultado = x + y;
    callBack(resultado);
    
}

function salidaSuma( result){
    console.log("\n");
    console.log(result);
}

function salidaHTML(result){
    document.getElementById("myH1").textContent = result;
}

suma(salidaSuma, 1, 1);

suma(salidaHTML, 1, 1);