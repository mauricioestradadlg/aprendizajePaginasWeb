function convertirANumeroRomano() {
    // Obtener el valor del input
    var numero = document.getElementById("numero").value;

    // Validar que el número esté en el rango permitido
    if (numero >= 1 && numero <= 10) {
        // Array de equivalencias de números romanos
        var romanos = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

        // Obtener el número romano correspondiente
        var numeroRomano = romanos[numero - 1];

        // Mostrar el resultado en el elemento con id "resultado"
        document.getElementById("output").innerText = "Número romano: " + numeroRomano;
    } else {
        // Mostrar un mensaje de error si el número no está en el rango permitido
        document.getElementById("output").innerText = "Ingresa un número válido (1-10).";
    }
}
