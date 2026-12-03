// Funciones de Javascript

//Funciones regulares

function space(){
    console.log("\n");
}

function line() {
    console.log("___________________________________________________________");
}



function frontend(){
    console.log("Lenguajes utilizados en FrontEnd");
    space();
    line();

    console.log("1- HTML");
    space();
    console.log("2- CSS");
    space();
    console.log("3- JavaScript");

}

frontend();


//Funciones con parametros


function name(nombre, edad){
    console.log("Hola " + nombre + " , tienes actualmente " + edad + " años");

}

line();
space();
name("Mauricio", 20)


// Funciones con return

function sumar(v1, v2) {
    return v1 + v2;
}

function restar(v1, v2) {
    return v1 - v2;
}

function multiplicar(v1, v2) {
    return v1 * v2;
}

function dividir(v1, v2) {
    return v1 / v2;
}


line();
space();

console.log("3 + 3 = " + sumar(3, 3));
console.log("3 - 3 = " + restar(3, 3));
console.log("3 * 3 = " + multiplicar(3, 3));
console.log("3 / 3 = " + dividir(3, 3));

