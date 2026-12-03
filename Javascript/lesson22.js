// Lesson 22 JS ( Manipulacion del DOM )

// 1. document.getElementById()                 // ELEMENT OR NULL
// 2. document.getElementsClassName()  // HTML COLLECTION
// 3. document.getElementsByTagName() // HTML COLLECTION
// 4. document.querySelector()                    // FIRST ELEMENT OR NULL
// 5. document.querySelectorAll()               // NODELIST


// Elementos de ID

let name = window.prompt("Cual es tu nombre: ");

let saludo = "Hola " + name;

function greetings(){

    document.getElementById("miID").textContent = saludo;
}

greetings();


// Elementos de Clase

let frase = "Esto esta programado desde HTML y JS";

const parrafos = document.getElementsByClassName("miClase");

for(let parrafo of parrafos){
    parrafo.textContent = frase;
}

parrafos[0].style.backgroundColor = "red";


// Elementos de Tag Name

const tags = document.getElementsByTagName("h2");

let phrase = "Hola Mundo!!!"

for(let tag of tags){
    tag.textContent = phrase;
}

tags[2].style.backgroundColor = "yellow";


// Elementos de Query Selector

const querys = document.querySelector("h3");

querys.textContent = "Solamente se modifico este texto H3"

// Elementos de Query Selector All

const qsa = document.querySelectorAll("h4");

for(let i of qsa){
    i.textContent = "Se modifico correctamente el parrafo"
}

