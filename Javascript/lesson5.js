//Ciclos For y While


//Consola


let ciclo = true;

while (ciclo) 
{
    let piezas = window.prompt("Cuantas piezas quieres agregar a tu inventario");

    console.log("Piezas actuales: ");
    console.log("\n");

    for (let i = 0; i < piezas; i++) {
        console.log("Pieza " + (i+1));

    }

    console.log(`Actualmente tienes ${piezas} piezas`);

    console.log("\n");

    let continuar = window.prompt("Quieres agregar mas piezas a tu catalogo? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if (continuar == 1){
        console.log("\n");
    }

    else if (continuar == 2){
        ciclo = false;
    }

}



