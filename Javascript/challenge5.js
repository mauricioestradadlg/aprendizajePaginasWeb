// Reto 5 JavaScript ( Sistema de Estacionamiento )


cycle = true;


function continuar(){

    let seguir = parseFloat(window.prompt("Seguiras usando el estacionamiento? \nPresiona 1 para continuar \nPresiona 2 para salir"));

    if (seguir == 1) {

        console.log("\n \n");
    }

    else if (seguir == 2) {

        cycle = false;
    }

}

while(cycle) {

    parking = ["1- 15 min o menos", "\n2- Hasta 30 min", "\n3- Hasta 45 min", "\n4- Hasta 1 hora", "\n5- Hasta 2 hrs", "\n6- Hasta 3 hrs o mas"]


    let boleto = window.prompt("Tienes el boleto a la mano? \nPresiona 1 si tienes el boleto \nPresiona 2 si se te perdio el boleto");

    

   if (boleto == 1) {

    let estacionamiento = window.prompt("Tiempo de Estacionamiento: \n"+ parking + "\n Elige una opcion: ");

    switch (estacionamiento) {

        case "1":
            console.log("No tienes que pagar estacionamiento :)");
            break;
        case "2":
            console.log("Pago de Estacionamiento : $50 MXN");
            break;   
        case "3":
            console.log("Pago de Estacionamiento : $60 MXN");
            break;
        case "4":
            console.log("Pago de Estacionamiento : $80 MXN");
            break;
        case "5":
            console.log("Pago de Estacionamiento : $100 MXN");
            break;  
        case "6":
            console.log("Pago de Estacionamiento : $150 MXN");
            break;           
    }
   }

   else if (boleto == 2) {

    console.log("Debes pagar $40 MXN para reponer tu boleto! ")
   }

   continuar();
}