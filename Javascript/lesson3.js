// Condicionales en JavaScript (If, Else-If, Else)




//Consola

let edad = window.prompt("Cual es tu edad: ");

if (edad >= 18){
    console.log("\n");
    console.log("Puedes entrar a esta pagina web!");
}

else if (edad < 18){
    console.log("\n");
    console.log("No puedes entrar a esta pagina web");
}


//HTML

const texto = document.getElementById("texto"); //Mandamos a llamar el bloque de texto en donde proporcionaremos el dato de entrada
const entrada = document.getElementById("entrada"); //Mandamos a llamar el boton con el que enviaremos el dato de entrada
const salida = document.getElementById("salida"); //Madamos a llamar el parrafo donde se vera el dato de salida

let age; //Variable de edad


//Funcion para el dato de salida en la pagina de HTML

entrada.onclick = function(){

    age = texto.value; // Lo que escribamos en el bloque sera igual al valor de la variable
    age = Number(age); //Declaramos la variable como tipo Int

    if (age >= 18){
        salida.textContent = "Puedes entrar a esta pagina web!"; //Funcion para dato de salida en el parrafo
       
    }
    
    else if (age < 18){
        
        salida.textContent = "No puedes entrar a esta pagina web"; //Funcion para dato de salida en el parrafo
       
    }
}