// Reto 9 JavaScript (Calculadora Aritmetica)


cycle = true;

function add (x, y) {

    return x + y;
}

function substract (x, y) {

    return x - y;
}

function multiply (x, y) {

    return x * y;
}

function divide (x, y) {

    return x / y;
}

function exponentation(x, y) {

    return Math.pow(x, y);
}

function squareRoot(x) {

    return Math.sqrt(x);
}

function continuar() {

    let seguir = window.prompt("Quieres hacer otro calculo? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if(seguir == "1"){
        console.log("\n");
    }

    else if(seguir == "2") {
        cycle = false;
    }
}

function values() {
    let num1 = parseFloat(window.prompt("Dame un numero: "));
    let num2 = parseFloat(window.prompt("Dame otro numero: "));

    return [num1, num2];
}


function calculadora(){

    opciones = ["\n1-Sumar", "\n2-Restar", "\n3-Multiplicar", "\n4-Dividir", "\n5-Exponentes", "\n6-Raiz Cuadrada"];

    let calculator = window.prompt("Elige una opcion: " + opciones);

    let numeros = values();
    
    switch(calculator){

        case '1':
            console.log("Resultado suma: " + add(numeros[0], numeros[1]));
            break;
        case '2':
            console.log("Resultado resta: " + substract(numeros[0], numeros[1]));
            break;
        case '3':
            console.log("Resultado multiplicacion: " + multiply(numeros[0], numeros[1]));
            break;
        case '4':
            console.log("Resultado division: " + divide(numeros[0], numeros[1]));
            break;
        case '5':
            console.log("Resultado exponente: " + exponentation(numeros[0], numeros[1]));
            break;
        case '6':
            numeros = parseFloat(window.prompt("Escribe un valor: "))
            console.log("Resultado raiz cuadrada: " + squareRoot(numeros));
            break;
        default:
            console.error("Algo hiciste mal!!!");
            break;                

    }
}

while(cycle){

    calculadora();
    continuar();
}


