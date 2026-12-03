// Funcion THIS

const atleta1 = {
    nombre: "Ronnie Coleman",
    deporte: "Fisicoculturismo",

    introduccion: function(){console.log('Mi nombre es ' + this.nombre + " y soy profesional en el " + this.deporte)},
    frase: function(){console.log("YEAH BUDDY! LIGHTWEIGHT BABYYYY!!!!")},
}

atleta1.introduccion();
atleta1.frase();

console.log("\n");


const atleta2 = {
    nombre: "Cristiano Ronaldo",
    deporte: "Soccer",

    introduccion: function(){console.log('Mi nombre es ' + this.nombre + " y soy profesional en el " + this.deporte)},
    frase: function(){console.log("SIIIIIIIIII!!!")},
}

atleta2.introduccion();
atleta2.frase();
