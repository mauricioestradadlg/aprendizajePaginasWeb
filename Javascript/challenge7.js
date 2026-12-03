//Reto 7 (Sistema de Calificaciones)

materias = ["Matematicas", "Fisica", "Historia", "Biologia", "Ingles", "Arte", "Programacion"];

cycle = true;

function space() {
    console.log("\n");
}

function continuar() {

    let seguir = parseFloat(window.prompt("Quieres calcular tu promedio de nuevo? \nPresiona 1 para continuar \nPresiona 2 para salir"));

    if (seguir == 1) {

        console.log("\n \n");
    }

    else if (seguir == 2) {

        cycle = false;
    }

} 

while (cycle) {

    let calificaciones = window.prompt("Calcula tu promedio \nPresiona 1 para comenzar \nPresiona 2 para salir");

    if (calificaciones == 1) {

        let m = parseFloat(window.prompt("Cual fue tu promedio en " + materias[0] + ":"));
        let f = parseFloat(window.prompt("Cual fue tu promedio en " + materias[1] + ":"));
        let h = parseFloat(window.prompt("Cual fue tu promedio en " + materias[2] + ":"));
        let b = parseFloat(window.prompt("Cual fue tu promedio en " + materias[3] + ":"));
        let i = parseFloat(window.prompt("Cual fue tu promedio en " + materias[4] + ":"));
        let a = parseFloat(window.prompt("Cual fue tu promedio en " + materias[5] + ":"));
        let p = parseFloat(window.prompt("Cual fue tu promedio en " + materias[6] + ":"));

        promedio = (m + f + h + b + i + a + p) / 7;

        console.log("Tu promedio es de: " + promedio.toFixed(2));

        if (promedio < 60) {

            space();
            console.log("Reprobaste el semestre :(");
            
        }

        else if (promedio < 70) {

            space();
            console.log("Todavia puedes salvar el semestre con los extraordinarios!!");

        }

        continuar();
    }

    else if (calificaciones == 2) {

        cycle = false;
    }
}