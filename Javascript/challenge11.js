/* RETO 11 JAVASCRIPT
Convertir de decimal a binario.
■ Convertir de decimal a octal.
■ Convertir de binario a decimal.
■ Convertir de octal a decimal.
■ Convertir de hexadecimal a decimal
*/



function decimalABinario(decimal) {
    return decimal.toString(2);
  }
  
  function decimalAOctal(decimal) {
    return decimal.toString(8);
  }
  
  function binarioADecimal(binario) {
    return parseInt(binario, 2);
  }
  
  function octalADecimal(octal) {
    return parseInt(octal, 8);
  }
  
  function hexadecimalADecimal(hexadecimal) {
    return parseInt(hexadecimal, 16);
  }
  


cycle = true;

function continuar(){

    let seguir = window.prompt("Quieres hacer otra conversion? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if(seguir == "1"){
        console.log("\n");
    }

    else if (seguir == "2"){
        cycle = false;
    }
}

function main(){

    menu = ["\n1-Convertir de decimal a binario", "\n2-Convertir de decimal a octal", "\n3-Convertir de binario a decimal", "\n4-Convertir de octal a decimal"
    , "\n5-Convertir de hexadecimal a decimal"];

    let opciones = window.prompt("Elige una opcion: " + menu);

    switch(opciones){

        case '1':
            console.log("Convertir de decimal a binario");
            console.log("\n");
            let decimal = parseInt(window.prompt("Escribe un valor decimal"));
            console.log(decimal + " en binario: " + decimalABinario(decimal));
            break;
        case '2':
            console.log("Convertir de decimal a octal");
            console.log("\n");
            let decimal1 = parseInt(window.prompt("Escribe un valor decimal"));
            console.log(decimal1 + " en octal: " + decimalAOctal(decimal1));
            break;
        case '3':
            console.log("Convertir de binario a decimal");
            console.log("\n");
            let binary = parseInt(window.prompt("Escribe un valor binario"));
            console.log(binary + " en decimal: " + binarioADecimal(binary));
            break;    
        case '4':
            console.log("Convertir de octal a decimal");
            console.log("\n");
            let octal = parseInt(window.prompt("Escribe un valor octal"));
            console.log(octal + " en decimal: " + octalADecimal(octal));
            break; 
        case '5':
            console.log("Convertir de hexadecimal a decimal");
            console.log("\n");
            let hexa = window.prompt("Escribe un valor hexa");
            console.log(hexa + " en decimal: " + hexadecimalADecimal(hexa));
            break;  
        default:
            console.error("Hiciste algo mal!!!");
            break;
    }
}


while(cycle){
    main();
    continuar();
}

