
function angulos(){
    var angulo = document.getElementById("angulo").value;

    angulo = parseFloat(angulo);

    if(angulo == "0" || angulo == "90" || angulo == "180" || angulo == "270" || angulo == "360"){
        document.getElementById("output").innerText = "El angulo de " + angulo + "° no pertenece en ningun Cuadrante";
    }

    else if(angulo <= -1 || angulo > 360){
        document.getElementById("output").innerText = "Escribe un angulo valido (0° - 360°)";
    }


    else if(angulo < 90){
        document.getElementById("output").innerText = "El angulo de " + angulo + "° va en el Cuadrante I";
    }

    else if(angulo < 180){
        document.getElementById("output").innerText = "El angulo de " + angulo + "° va en el Cuadrante II";
    }

    else if(angulo < 270){
        document.getElementById("output").innerText = "El angulo de " + angulo + "° va en el Cuadrante III";
    }

    else if(angulo < 360){
        document.getElementById("output").innerText = "El angulo de " + angulo + "° va en el Cuadrante IV";
    }

   

    
}

