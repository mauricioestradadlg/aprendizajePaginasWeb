// Calcular promedio


function promedioCalificaciones(){
    var math = parseFloat(document.getElementById("mate").value );
    var physics =parseFloat( document.getElementById("fisica").value) ;
    var coding = parseFloat(document.getElementById("compu").value) ;
    var chemistry = parseFloat(document.getElementById("quimica").value) ;
    var idioma = parseFloat(document.getElementById("ingles").value) ;
    var gym = parseFloat(document.getElementById("gym").value) ;


    var promedio = (math + physics + coding + chemistry + idioma + gym) / 6;

    document.getElementById("output").innerHTML = "Tu promedio es de: " + promedio;
}