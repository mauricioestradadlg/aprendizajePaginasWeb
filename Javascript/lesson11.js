// Excepciones en JavaScript


let cycle = true;

try {
    while (cycle) {
        let options = window.prompt("Escribe un numero del 1 - 4: ");

        switch (options) {
            case '1':
                console.log("Hola Mundo");
                break;
            case '2':
                console.log("Hello World");
                break;
            case '3':
                console.log("Salut Monde");
                break;
            case '4':
                console.log("HEY");
                break;
            default:
                console.log("Número no válido");
        }

        let ciclo = window.prompt("Quieres continuar? \nPresiona 1 para continuar \nPresiona 2 para salir");

        if (ciclo === '1') {
            console.log("\n");
        } else if (ciclo === '2') {
            cycle = false;
        }
    }
} catch (error) {
    console.error('Hiciste algo mal: ' + error.message);
} finally {
    console.log("___________________________")
    console.log("FIN DEL PROGRAMA");
}




