

//Reto 3 JavaScript (Conversion de Enteros a Numeros Romanos)

cycle = true;

function continuar(){

    let seguir = window.prompt("Quieres hacer otra conversion? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if (seguir == 1) {

        console.log("\n \n");
    }

    else if (seguir == 2) {

        cycle = false;
    }

}


while(cycle) {

    let entero = window.prompt("Conversion Enteros a Romano \nEscribe un numero del 1 - 10");

    switch(entero) {

        case "1":
            console.log("1 en romano: I");
            break;
        case "2":
            console.log("2 en romano: II");
            break;  
        case "3":
            console.log("3 en romano: III");
            break;      
        case "4":
            console.log("4 en romano: IV");
            break;
        case "5":
            console.log("5 en romano: V");
            break;   
        case "6":
            console.log("6 en romano: VI");
            break;
        case "7":
            console.log("7 en romano: VII");
            break; 
        case "8":
            console.log("8 en romano: VIII");
            break;
        case "9":
            console.log("9 en romano: IX");
            break;
        case "10":
            console.log("10 en romano: X");
            break;   
            
        default:
            console.error("Hiciste algo mal");
            break;    
                       
    }

    continuar();
}