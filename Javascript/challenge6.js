// Reto 6 (Costos de Viaje)


ciudades = ["1-Ciudad de Mexico", "\n2-Cancun", "\n3-Acapulco", "\n4-Los Cabos", "\n5-Puerto Vallarta"];

cycle = true;

function space() {
    console.log("\n");
}

function continuar() {

    let seguir = parseFloat(window.prompt("Quieres cotizar otro viaje? \nPresiona 1 para continuar \nPresiona 2 para salir"));

    if (seguir == 1) {

        console.log("\n \n");
    }

    else if (seguir == 2) {

        cycle = false;
    }

}

function cotizacion() {
    
    let vuelos = parseFloat(window.prompt("Cual seria tu presupuesto para Vuelos: "))

    let uber = parseFloat(window.prompt("Cual seria tu presupuesto para Uber: "));

    let comida = parseFloat(window.prompt("Cual seria tu presupuesto para Comida: "));

    let actividades = parseFloat(window.prompt("Cual seria tu presupuesto para Actividades: "));

    let hotel = parseFloat(window.prompt("Cual seria tu presupuesto para Hotel: "));

    presupuesto = vuelos + uber + comida + actividades + hotel;

    console.log("Presupuesto del viaje: ");

    console.log("Vuelos: $" +vuelos + "\nUber: $" +uber + "\nComida: $" +comida + "\nActividades: $" +actividades + "\nHotel: $" +hotel + "\n\nTotal: $" +presupuesto);

    if ( presupuesto < 10000) {

        space();
        console.log("Tu presupuesto esta muy limitado, considera ahorrar mas para el viaje!");
    }

    else if (presupuesto < 16000) {

        space();
        console.log("No esta mal tu presupuesto, aunque te perderas de varias actividades :)");

    }

    else if (presupuesto > 20000) {

        space();
        console.log("Estas muy bien de presupuesto, disfruta tu viaje! :)");
    }

}

while(cycle) {

    let destino = window.prompt("Elige un destino turistico: \n" + ciudades + "\nCotiza tu viaje: ");

    switch(destino) {

        case '1':
            console.log("CDMX");
            space();
            cotizacion();
            break;
        case '2':
            console.log("Cancun");
            cotizacion();
            break;
        case '3':
            console.log("Acapulco");
            cotizacion();
            break;
        case '4':
            console.log("Los Cabos");
            cotizacion();
            break;  
        case '5':
            console.log("Puerto Vallarta");
            cotizacion();
            break;
        default:
            console.log("Hiciste algo mal!");          
    }

    continuar();

}