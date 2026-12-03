// Herencia en JavaScript


// Clase Principal
class Humano{

    constructor(nombre, genero, raza){
        this.nombre = nombre;
        this.genero = genero;
        this.raza = raza;
    }

    info(){
        console.log("Informacion de Humano: ")
        console.log("Nombre: " + this.nombre);
        console.log("Genero: " + this.genero);
        console.log("Raza: " + this.raza);
    }
}


// Subclase 1
class Hombre extends Humano {
    
    genero = "Masculino";

    actividades() {

        console.log("Actividades del Hombre: ");
        console.log("\n");
        console.log("1- Proveer para su familia \n2-Ser valientes \n3-Ser Fuertes");
    }
}

// Subclase 2
class Mujer extends Humano {
    
    genero = "Femenino";

    actividades() {

        console.log("Actividades de la Mujer: ");
        console.log("\n");
        console.log("1- Cuidar a sus hijos \n2-Mantenimiento del hogar \n3-Preparar la comida");
    }
}


const mauricio = new Hombre("Mauricio", this.genero ,"Caucasico");

mauricio.info();

console.log("\n");

mauricio.actividades();

const sofia = new Mujer("Sofia", this.genero, "Latina")

console.log("\n");

sofia.info();

console.log("\n");

sofia.actividades();