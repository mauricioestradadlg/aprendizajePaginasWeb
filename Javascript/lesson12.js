// Clases y Objetos 


//Clase
const persona1 = {

    //Atributos
    nombre: "Mauricio",
    apellido: "Estrada",
    edad: 20,
    estudianteActivo: true,

    //Metodos
    carrera: function(){console.log("Estudio Ingenieria de Software")},
    empleo: function(){console.log("Trabajo de medio tiempo en Julio como asesor de ventas")},
}

const persona2 = {

    nombre: "Oscar",
    apellido: "Moreno",
    edad: 22,
    estudianteActivo: false,


    carrera: function(){console.log("Estudiare Medicina en el futuro")},
    empleo: function(){console.log("Trabajo de tiempo completo en Julio como asesor de ventas")},
}




console.log("Mi nombre es " + persona1.nombre + " " + persona1.apellido); //Mandar a llamar un atributo
console.log("Tengo actualmente: " + persona1.edad + " años");
persona1.carrera(); //Mandar a llamar un metodo
console.log("Soy estudiante activo: " + persona1.estudianteActivo);

console.log("\n");

console.log("Mi nombre es " + persona2.nombre + " " + persona2.apellido);
console.log("Tengo actualmente: " + persona2.edad + " años");
persona2.carrera();
console.log("Soy estudiante activo: " + persona2.estudianteActivo);