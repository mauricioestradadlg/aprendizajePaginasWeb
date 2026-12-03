// Funcion class en JavaScript

function space(){
    console.log("\n");
}

//Clase del objeto
class Game {
 
    // Constructor de atributos (Ademas de instanciar objetos, permite personalizar las variables como sea)
    constructor(name, year, genre, price){

        this.name = name;
        this.year = year;
        this.genre = genre;
        this.price = price;

    }

    //Metodos

    play(){
        console.log("Estas jugando " + this.name);
    }

    info(){
        console.log("Videojuego: " + this.name);
        console.log("Año de Lanzamiento: " + this.year);
        console.log("Genero: " + this.genre);
        console.log("Precio: $" + this.price.toFixed(2)); // Funcion toFixed = Amplia el numero de decimales, aqui estamos aumentando a 2 numeros decimales
    }


}


const gta5 = new Game("Grand Theft Auto V", 2013, "Accion", 29.5);

gta5.play();

space();


gta5.info();

space();


const mw3 = new Game("Call of Duty: Modern Warfare III", 2023, "Shooter", 59.8);

mw3.play();

space();

mw3.info();