

function mostrarAlerta() {
    alert('Debes pagar $40 MXN para reponer tu boleto');
}


function costoEstacionamiento(tiempo) {
    let costoTotal;

    if (tiempo <= 15) {
        costoTotal = 0;
    } else if (tiempo <= 30) {
        costoTotal = 50;
    } else if (tiempo <= 45) {
        costoTotal = 60;
    } else if (tiempo <= 60) {
        costoTotal = 80;
    } else if (tiempo <= 120) {
        costoTotal = 100;
    } else {
        costoTotal = 150;
    }

    // Actualiza el elemento HTML con el costo total
    document.getElementById("costo").innerText = `$${costoTotal.toFixed(2)} MXN`;
}