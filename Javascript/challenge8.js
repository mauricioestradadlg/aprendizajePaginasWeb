
//Reto 8 JS (Calculo de Comisiones, Bonos, Sueldos, Aguinaldo y Prima Vacacional)


cycle = true;

function space() {

    console.log("\n");
}

function line() {

    console.log("_____________________________");
}

function continuar() {
    let seguir = window.prompt("Quieres checar algo mas? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if (seguir == "1") {

        space();
        line();
        space();

    }

    else if(seguir == "2") {
        cycle = false;
    }

}

function sueldos(){

    let wage = window.prompt("Elige una opcion: " + "\n1-Tiempo Completo" + "\n2-Medio Tiempo");

    if(wage == "1") {

        console.log("Tu sueldo base es de $10,000 MXN");
    }

    else if(wage == "2") {
        console.log("Tu sueldo base es de $7,500 MXN");
    }
}

function comissionsM(){

    let budget = window.prompt("Cual era tu presupuesto del mes: ");
    let sales = window.prompt("Cuanto vendieron en total: ");
    let ventaIndividual = window.prompt("Cuanto vendiste TU en total: ");
    
    budget80 = budget * 0.8;
    comision = 0.02;
    comisiones = comision * ventaIndividual;
    sueldoM = 7500;

    if(sales < budget80) {

        console.log("No recibiras bono :( ");
        console.log("Comisiones: $" +comisiones);
        console.log("Tu salario en total es: $" + (sueldoM + comisiones));
    }

    else if(sales >= budget80) {

        comision = 0.025;
        console.log("Recibiras bono :) ");
        console.log("Comisiones: $" +comisiones.toFloat(2));
        console.log("Tu salario en total es: $" + (sueldoM + comisiones));
    }

    else if(sales > budget) {

        comision = 0.03;
        console.log("Recibiras bono :) ");
        console.log("Cumpliste con el presupuesto del mes :D ");
        console.log("Comisiones: $" +comisiones.toFloat(2));
        console.log("Tu salario en total es: $" + (sueldoM + comisiones));
    }

}

function comissionsC(){

    let budget = window.prompt("Cual era tu presupuesto del mes: ");
    let sales = window.prompt("Cuanto vendieron en total: ");
    let ventaIndividual = window.prompt("Cuanto vendiste TU en total: ");
    
    budget80 = budget * 0.8;
    comision = 0.02;
    comisiones = comision * ventaIndividual;
    sueldoC = 10000;

    if(sales < budget80) {

        console.log("No recibiras bono :( ");
        console.log("Comisiones: $" +comisiones);
        console.log("Tu salario en total es: $" + (sueldoC + comisiones));
    }

    else if(sales >= budget80) {

        comision = 0.025;
        console.log("Recibiras bono :) ");
        console.log("Comisiones: $" +comisiones.toFloat(2));
        console.log("Tu salario en total es: $" + (sueldoC + comisiones));
    }

    else if(sales > budget) {

        comision = 0.03;
        console.log("Recibiras bono :) ");
        console.log("Cumpliste con el presupuesto del mes :D ");
        console.log("Comisiones: $" +comisiones.toFloat(2));
        console.log("Tu salario en total es: $" + (sueldoC + comisiones));
    }

}

function comissiones(){
    let wage = window.prompt("Elige una opcion: " + "\n1-Tiempo Completo" + "\n2-Medio Tiempo");

    if(wage == "1") {

        comissionsC();
    }

    else if(wage == "2") {
        comissionsM();
    }
}

function aguinaldoM(){

    let work = window.prompt("Trabajaste todo el año? \nPresiona 1 si es correcto \nPresiona 2 si no trabajaste todo el año");

    if (work == "1") {

        console.log("Te toca $3,750 MXN de Aguinaldo :D");
    }

    else if (work == "2"){

        let months = window.prompt("Cuantos meses llevas trabajando?");

        diasLaborados = months * 30;

        parteProporcional = (3750/365) * diasLaborados;

        console.log("Te toca de Aguinaldo: $" + parteProporcional);
    }
}

function aguinaldoC(){

    let work = window.prompt("Trabajaste todo el año? \nPresiona 1 si es correcto \nPresiona 2 si no trabajaste todo el año");

    if (work == "1") {

        console.log("Te toca $5,000 MXN de Aguinaldo :D");
    }

    else if (work == "2"){

        let months = window.prompt("Cuantos meses llevas trabajando?");

        diasLaborados = months * 30;

        parteProporcional = (5000/365) * diasLaborados;

        console.log("Te toca de Aguinaldo: $" + parteProporcional);
    }
}

function aguinaldo() {
    let wage = window.prompt("Elige una opcion: " + "\n1-Tiempo Completo" + "\n2-Medio Tiempo");

    if(wage == "1") {

        aguinaldoC();
    }

    else if(wage == "2") {
        aguinaldoM();
    }
}

function primaV(){

    let wage = window.prompt("Elige una opcion: " + "\n1-Tiempo Completo" + "\n2-Medio Tiempo");

    if(wage == "1") {

        sueldo = 10000;
        salarioDiario = sueldo/30;
        primaVacacional = (salarioDiario * 12) * 0.25;
        console.log("Tu prima vacacional es de: $" + primaVacacional);
    }

    else if(wage == "2") {

        sueldo = 7500;
        salarioDiario = sueldo/30;
        primaVacacional = (salarioDiario * 12) * 0.25;
        console.log("Tu prima vacacional es de: $" + primaVacacional);
    }
    
}

function programa(){

    opciones = ["\n1- Consultar Bonos y Comisiones", "\n2- Consultar Sueldo Base", "\n3- Consultar Aguinaldo", "\n4- Consultar Prima Vacacional"];

    let option = window.prompt("Elige una opcion: " + opciones);

    switch(option) {

        case '1':
            comissiones();
            break;
        case '2':
            sueldos();
            break;
        case '3':
            aguinaldo();
            break;
        case '4':
            primaV();
            break;
        default:
            console.error("Hiciste algo mal");
            break;
    }
}


while(cycle){

    programa();
    continuar();

}