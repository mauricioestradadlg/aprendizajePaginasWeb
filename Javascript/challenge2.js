// Reto 2 (Conversion de Edad y Peso en el Sistema Solar)

cycle = true;

function space() {

    console.log("\n");
}

function line() {

    console.log("________________________________________");
}

function continuar(){

    let seguir = window.prompt("Quieres hacer otra conversion? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if (seguir == 1) {

        line();
        space();
    }

    else if (seguir == 2) {

        cycle = false;
    }

}



planetas = ["1-Luna", "\n2-Mercurio", "\n3-Venus", "\n4-Marte", "\n5-Jupiter", "\n6-Saturno", "\n7-Urano", "\n8-Neptuno"];


function moon(weight, age) {

    let result1 = weight * 0.17;
    let result2 = age * 1;
    console.log("Estadisticas en la Luna: ");
    console.log("Peso: " + result1.toFixed(2) + " N");
    console.log("Edad: " + result2.toFixed(2) + " años");

    return result1 && result2;
}

function mercury(weight, age) {

    let result1 = weight * 3.7;
    let result2 = age * 0.2408;
    console.log("Estadisticas en Mercurio: ");
    console.log("Peso: " + result1.toFixed(2) + " N");
    console.log("Edad: " + result2.toFixed(2) + " años");

    return result1 && result2;
}

function venus(weight, age) {

    let result1 = weight * 8.87;
    let result2 = age * 0.6151;
    console.log("Estadisticas en Venus: ");
    console.log("Peso: " + result1.toFixed(2) + " N");
    console.log("Edad: " + result2.toFixed(2) + " años");

    return result1 && result2;
}

function mars(weight, age) {

    let result1 = weight * 3.71;
    let result2 = age * 1.88;
    console.log("Estadisticas en Marte: ");
    console.log("Peso: " + result1.toFixed(2) + " N");
    console.log("Edad: " + result2.toFixed(2) + " años");

    return result1 && result2;
}

function jupiter(weight, age) {

    let result1 = weight * 24.79;
    let result2 = age * 11.86;
    console.log("Estadisticas en Jupiter: ");
    console.log("Peso: " + result1.toFixed(2) + " N");
    console.log("Edad: " + result2.toFixed(2) + " años");

    return result1 && result2;
}

function saturn(weight, age) {

    let result1 = weight * 10.44;
    let result2 = age * 29.44;
    console.log("Estadisticas en Saturno: ");
    console.log("Peso: " + result1.toFixed(2) + " N");
    console.log("Edad: " + result2.toFixed(2) + " años");

    return result1 && result2;
}

function uranus(weight, age) {

    let result1 = weight * 8.69;
    let result2 = age * 84.01;
    console.log("Estadisticas en Urano: ");
    console.log("Peso: " + result1.toFixed(2) + " N");
    console.log("Edad: " + result2.toFixed(2) + " años");

    return result1 && result2;
}

function neptune(weight, age) {

    let result1 = weight * 11.15;
    let result2 = age * 164.79;
    console.log("Estadisticas en Neptuno: ");
    console.log("Peso: " + result1.toFixed(2) + " N");
    console.log("Edad: " + result2.toFixed(2) + " años");

    return result1 && result2;
}

while (cycle) {

    let opcion = window.prompt(planetas + "\n \nElige un numero correspondiente: ");

    let peso;
    let edad;

    switch (opcion) {

        //Luna
        case "1":
            peso = window.prompt("Cual es tu peso [kg]: ");
            edad = window.prompt("Cuantos años tienes: ");
            
            moon(peso, edad);
            break;
        //Mercurio
        case "2":
            peso = window.prompt("Cual es tu peso [kg]: ");
            edad = window.prompt("Cuantos años tienes: ");
                
            mercury(peso, edad);
            break;    
        //Venus    
        case "3":
            peso = window.prompt("Cual es tu peso [kg]: ");
            edad = window.prompt("Cuantos años tienes: ");
                
            venus(peso, edad);
            break;  
        //Marte 
        case "4":
            peso = window.prompt("Cual es tu peso [kg]: ");
            edad = window.prompt("Cuantos años tienes: ");
            
            mars(peso, edad);
            break;
        //Jupiter
        case "5":
            peso = window.prompt("Cual es tu peso [kg]: ");
            edad = window.prompt("Cuantos años tienes: ");
            
            jupiter(peso, edad);
            break;
        //Saturno
        case "6":
            peso = window.prompt("Cual es tu peso [kg]: ");
            edad = window.prompt("Cuantos años tienes: ");
            
            saturn(peso, edad);
            break;
        //Urano
        case "7":
            peso = window.prompt("Cual es tu peso [kg]: ");
            edad = window.prompt("Cuantos años tienes: ");
            
            uranus(peso, edad);
            break;
        //Neptuno
        case "8":
            peso = window.prompt("Cual es tu peso [kg]: ");
            edad = window.prompt("Cuantos años tienes: ");
            
            neptune(peso, edad);
            break;

        default:
            console.error("Elige una opcion valida");
    }

    continuar();
}


