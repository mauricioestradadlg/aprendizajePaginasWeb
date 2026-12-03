// Reto 1 (Conversion de Divisas)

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

function usd(mxn) {

    return mxn / 20;
}

function eur(mxn) {

    return mxn / 22;
}

function gbp(mxn) {

    return mxn / 25;
}

function cad(mxn) {

    return mxn / 13;
}


while(cycle) {

    let conversiones = window.prompt("Elige una conversion de Divisas: \n1-MXN a USD \n2-MXN a EUR \n3-MXN a GBP \n4-MXN a CAD");

    switch (conversiones) {

        case "1":
            console.log("MXN a USD");

            let pesos = window.prompt("Escribe la cantidad de pesos a convertir: ");
            console.log("$" +pesos + " MXN = $" + usd(pesos).toFixed(2) + " USD")
            break;
        case "2":
            console.log("MXN a EUR");

            let pesos1 = window.prompt("Escribe la cantidad de pesos a convertir: ");
            console.log("$" +pesos1 + " MXN = " + eur(pesos1).toFixed(2) + " EUR");
            break;
        case "3":
            console.log("MXN a GBP");

            let pesos2 = window.prompt("Escribe la cantidad de pesos a convertir: ");
            console.log("$" +pesos2 + " MXN = " + gbp(pesos2).toFixed(2) + " GBP");
            break;
        case "4":
            console.log("MXN a CAD");

            let pesos3 = window.prompt("Escribe la cantidad de pesos a convertir: ");
            console.log("$" +pesos3 + " MXN = $" + cad(pesos3).toFixed(2) + " CAD");
            break;
            
        default:
            console.error("Elige una opcion valida");
            break;    
    }

    continuar();

}