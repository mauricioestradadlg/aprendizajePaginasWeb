

// Funciones Matematicas en JavaScript

/*

1- Exponentes (x)
2- Raiz Cuadrada 
3- Funciones Trigonometricas
4- Redondeo ( Math Floor, Math Ceiling)
5- Absoluto


*/

//Exponentes

function space(){
    console.log("\n");
}

let num1 = Math.pow(3, 2);

let num2 = Math.pow(3, 3);

console.log("3 al cuadrado: " + num1);

console.log("3 al cubo: " + num2);

space();


//Raiz Cuadrada

let num3 = Math.sqrt(25);

let num4  = Math.sqrt(9);

console.log("Raiz cuadrada de 25: " + num3);

console.log("Raiz cuadrada de 9: " + num4);

space();


//Redondeo

let myFloor = Math.floor(1.5);

let myCeil = Math.ceil(1.5);

let myRound = Math.round(1.5667)

console.log("Redondeo hacia abajo de 1.5: " + myFloor);

console.log("Redondeo hacia arriba de 1.5: " + myCeil);

console.log("Redondeo mas cercano de 1.5667: " + myRound);

space();


//Valores Absolutos

let myNum1 = Math.abs(1);
let myNum2 = Math.abs(-1);

console.log("Valor absoluto de 1: " + myNum1);
console.log("Valor absoluto de -1: " + myNum2);

space();

//Funciones Trigonometricas

let coseno = Math.cos(1);
let seno = Math.cos(1);
let tangente = Math.tan(1);

console.log("Coseno de 1: " + coseno);
console.log("Seno de 1: "+ seno);
console.log("Tangente de 1: " + tangente);

space();

// Funcion random


let myRandom = Math.floor(Math.random() * 10) + 1;
console.log("Numero aleatorio (1-10): " + myRandom); // Devuelve un número entero aleatorio entre 1 y 10