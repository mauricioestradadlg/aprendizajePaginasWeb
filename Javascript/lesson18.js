// Funcion Super en JavaScript

/*

En JS, se utiliza la funcion "super" para
personalizar tanto atributos y metodos en 
subclases, no es como Java que la funcion para
personalizar metodos se llama "OverRide"

*/


class Animal{

    constructor(nombre, especie) {
        this.nombre = nombre;
        this.especie = especie;
    }

    movimiento(velocidad){
        console.log("El " + this.nombre + " se mueve a una velocidad de " + velocidad + " km/h")
    }

    speciesInfo(){
        console.log("El " + this.nombre + " es un " + this.especie)
    }
}


class Tigre extends Animal {

    // Super
    constructor(nombre, especie, correr) {
        super(nombre, especie);
        this.correr = correr;
    }

    // OverRide
    run(){
        console.log("El " + this.nombre + " puede correr");
        super.movimiento(this.correr);
    }

    tigerInfo(){
        super.speciesInfo();
    }
}

class Tiburon extends Animal {

    constructor(nombre, especie, nadar) {
        super(nombre, especie);
        this.nadar = nadar;
    }

    swim(){
        console.log("El " + this.nombre + " puede nadar");
        super.movimiento(this.nadar);
    }

    sharkInfo(){
        super.speciesInfo();
    }
}

class Aguila extends Animal{

    constructor(nombre, especie, volar){
        super(nombre, especie);
        this.volar = volar;
    }

    fly(){
        console.log("El " + this.nombre + " puede volar");
        super.movimiento(this.volar);
    }

    eagleInfo(){
        super.speciesInfo();
    }
}


const tiger = new Tigre("Tigre", "Mamifero", 40);
const shark = new Tiburon("Tiburon", "Pescado", 25);
const eagle = new Aguila("Aguila", "Ave", 60);

tiger.run();
tiger.tigerInfo();
console.log("\n");

shark.swim();
shark.sharkInfo();
console.log("\n");

eagle.fly();
eagle.eagleInfo();