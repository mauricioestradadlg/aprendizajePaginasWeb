// Función para calcular la edad y peso en el espacio
function calcular() {
    // Obtener valores del planeta, edad y peso ingresados por el usuario
    const planet = document.getElementById('planet').value;
    const edad = parseInt(document.getElementById('edad').value);
    const peso = parseFloat(document.getElementById('peso').value);

    // Valores de gravedad en los diferentes planetas (en m/s^2)
    const gravedades = {
        mercury: 3.7,
        venus: 8.87,
        mars: 3.71,
        jupiter: 24.79,
        saturn: 10.44,
        uranus: 8.69,
        neptune: 11.15
    };

    // Calcular la edad en el planeta seleccionado (considerando años terrestres)
    const edadPlaneta = edad * (1 / obtenerFactorEdad(planet));

    // Calcular el peso en el planeta seleccionado
    const pesoPlaneta = peso * gravedades[planet];

    // Mostrar los resultados en el párrafo de salida
    document.getElementById('salida').innerText = `Edad:  ${edadPlaneta.toFixed(2)} años \nPeso:  ${pesoPlaneta.toFixed(2)} kg`;
}

// Función para obtener el factor de conversión de edad para cada planeta
function obtenerFactorEdad(planet) {
    const factoresEdad = {
        mercury: 0.2408467,
        venus: 0.61519726,
        mars: 1.8808158,
        jupiter: 11.862615,
        saturn: 29.447498,
        uranus: 84.016846,
        neptune: 164.79132
    };
    return factoresEdad[planet];
}

// Evento click del botón para calcular
document.getElementById('entrada').addEventListener('click', calcular);
