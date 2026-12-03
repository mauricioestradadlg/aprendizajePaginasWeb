// Reto 4 (Angulos del Plano Cartesiano)


cycle = true;

function continuar(){

    let seguir = parseFloat(window.prompt("Quieres hacer otra conversion? \nPresiona 1 para continuar \nPresiona 2 para salir"));

    if (seguir == 1) {

        console.log("\n \n");
    }

    else if (seguir == 2) {

        cycle = false;
    }

}

while(cycle) {

    let angle = window.prompt("Escribe un angulo: (0 - 360°)");

    if (angle == 90 || angle == 180 || angle == 270 || angle == 360) {

        console.log("El angulo de " + angle + "° no pertenece a ningun Cuadrante");
    }

    else if (angle < 89) {

        console.log("El angulo de " + angle + "° pertenece al Cuadrante I");
    }

    else if (angle < 179) {

        console.log("El angulo de " + angle + "° pertenece al Cuadrante II");
    }

    else if (angle < 269) {

        console.log("El angulo de " + angle + "° pertenece al Cuadrante III");
    }

    else if (angle < 359) {

        console.log("El angulo de " + angle + "° pertenece al Cuadrante IV");
    }

    

    continuar();

}