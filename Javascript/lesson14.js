// Constructores en JavaScript

function space() {
    console.log("\n");
}

function Game(name, year, genre){
    this.name = name,
    this.year = year,
    this.genre = genre,

    this.play = function(){console.log("Estas jugando " + this.name)}
}

const gta5 = new Game ("Grand Theft Auto V", 2013, "Accion");
const valorant = new Game ("Valorant", 2020, "Shooter");
const fortnite = new Game("Fortnite", 2017, "Battle Royale");

gta5.play();

space();

valorant.play();

space();

fortnite.play();