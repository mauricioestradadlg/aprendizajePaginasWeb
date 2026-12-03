const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function borrar(){
    display.value = "";
}

function calcular(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
}

function raizCuadrada() {
    const input = display.value;
    const numero = parseFloat(input);

    if (!isNaN(numero) && numero >= 0) {
        display.value = Math.sqrt(numero);
    } else {
        display.value = "Error";
    }
}