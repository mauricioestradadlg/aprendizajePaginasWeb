// Reto 18 JS (Minijuego a base de codigo)


cycle = true;

function tryAgain(){

    let seguir = window.prompt("Quieres jugar de nuevo? \nPresiona 1 para continuar \nPresiona 2 para salir del juego");

    if (seguir == 1){
        
    }

    else if(seguir == 2){
        cycle = false;
    }
}

function game(){
    const opciones = ["piedra", "papel", "tijera"];
    const seleccionUsuario = prompt("Elige: piedra, papel o tijera").toLowerCase();
    const seleccionMaquina = opciones[Math.floor(Math.random() * 3)];

    window.alert(`La máquina elige: ${seleccionMaquina}`);

    if (seleccionUsuario === seleccionMaquina) {
    window.alert("Empate");
    } else if (
    (seleccionUsuario === "piedra" && seleccionMaquina === "tijera") ||
    (seleccionUsuario === "papel" && seleccionMaquina === "piedra") ||
    (seleccionUsuario === "tijera" && seleccionMaquina === "papel")
    ) {
    window.alert("¡Ganaste!");
    } else {
    window.alert("Perdiste. Intenta de nuevo.");
    }
}

while(cycle){
    game();
    tryAgain();
}