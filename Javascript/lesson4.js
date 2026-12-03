// Condicionales en JavaScript (Switches)



//Consola



let dia = window.prompt("Escribe un numero del 1 al 7");

switch(dia){
    case '1':
        console.log("Hoy es Lunes!");
        break;
        
    case '2':
        console.log("Hoy es Martes!");
        break;

    case '3':
        console.log("Hoy es Miercoles!");
        break;
        
    case '4':
        console.log("Hoy es Jueves!");
        break;
        
    case '5':
        console.log("Hoy es Viernes!");
        break;
        
    case '6':
        console.log("Hoy es Sabado!");
        break;
        
    case '7':
        console.log("Hoy es Domingo!");
        break;    

    default:
        console.log("Escribe un numero valido!");
        
}



//HTML

const texto = document.getElementById("texto"); //Mandamos a llamar el bloque de texto en donde proporcionaremos el dato de entrada
const entrada = document.getElementById("entrada"); //Mandamos a llamar el boton con el que enviaremos el dato de entrada
const salida = document.getElementById("salida"); //Madamos a llamar el parrafo donde se vera el dato de salida


let day;

entrada.onclick = function()
{
    day = texto.value;
    day = Number(day);

    switch(day){
        case  1:
            salida.textContent = " Hoy es Lunes";
            break;
            
        case  2:
            salida.textContent = " Hoy es Martes";
            break;
    
        case  3:
            salida.textContent = " Hoy es Miercoles";
            break;
            
        case  4:
            salida.textContent = " Hoy es Jueves";
            break;
            
        case  5:
            salida.textContent = " Hoy es Viernes";
            break;
            
        case  6:
            salida.textContent = " Hoy es Sabado";
            break;
            
        case  7:
            salida.textContent = " Hoy es Domingo";
            break;    
    
        default:
            salida.textContent = "Escribe un numero valido!";

    }

}