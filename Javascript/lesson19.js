// Getters y Setters en JavaScript (Atributos Privados)



class Videogame {

    constructor(name, year, genre) {

        // Atributos Privados de una clase
        this._name = name;
        this._year = year;
        this._genre = genre;
    }

    // Setters

    set name(title) {
        if (title && typeof title === 'string') {
            this._name = title;
        }

        else {
            console.error("El nombre debe ser string");
        }
    }

    set year(launch) {
        if (launch && typeof launch === 'number') {
            this._year = launch;
        }

        else {
            console.error("El año debe ser entero");
        }
    }

    set genre(category) {
        if (category && typeof category === 'string') {
            this._genre = category;
        }

        else {
            console.error("El genero debe ser un string");
        }
    }

      // Getters

      get name(){
        return this._name
    }

    get year(){
        return this._year
    }

    get genre(){
        return this._genre
    }
}


const gta5 = new Videogame("Grand Theft Auto V", 2013, "Action");

const mw3 = new Videogame(22, "gg ez", 3412);


console.log(gta5.name);

console.log(mw3.name);