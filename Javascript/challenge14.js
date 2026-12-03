// Reto 14 JS (Sistema de Empleados)

/*

1- Mostrar Info
2- Dar de Alta
3- Dar de Baja
*/



class empleadoJulio {

    constructor(nombre, id, puesto, salarioBase, jornadaLaboral){
        this.nombre = nombre;
        this.id = id;
        this.puesto = puesto;
        this.salarioBase = salarioBase;
        this.jornadaLaboral = jornadaLaboral;
        
    }

    infoEmpleado(){
        console.log("Nombre: " + this.nombre);
        console.log("ID: " + this.id);
        console.log("Puesto: " + this.puesto);
        console.log("Salario Base: " + this.salarioBase);
        console.log("Jornada Laboral: " + this.jornadaLaboral);
        console.log("\n\n");

    }
}

class medioTiempo extends empleadoJulio {
    constructor(nombre, id, puesto, salarioBase, jornadaLaboral){
        super(nombre, id, puesto);
        this.salarioBase = 7500;
        this.jornadaLaboral = "6 horas";
    }
}

class tiempoCompleto extends empleadoJulio {
    constructor(nombre, id, puesto, salarioBase, jornadaLaboral){
        super(nombre, id, puesto);
        this.salarioBase = 10000;
        this.jornadaLaboral = "9 horas";
    }
}

cycle = true;
partTime = [];
fullTime = [];

function continuar(){

    let seguir = window.prompt("Quieres hacer algo mas? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if (seguir == 1){
        console.log("\n \n");
    }

    else if(seguir == 2){
        cycle = false;
    }
}

function addEmployee(){


    let nombre = window.prompt("Nombre del empleado: ");
    let matricula = window.prompt("ID del empleado: ");
    let trabajo = window.prompt("Puesto del empleado: ");

    let contrato = window.prompt("\nElige una opcion:" + "\n1-Medio Tiempo" + "\n2-Tiempo Completo");

    if(contrato == '1'){
        let nuevoEmpleado = new medioTiempo(nombre, matricula, trabajo);
        partTime.push(nuevoEmpleado);
        window.alert("Empleado agregado con exito!");
    }
    else if(contrato == '2'){
        let nuevoEmpleado = new tiempoCompleto(nombre, matricula, trabajo);
        fullTime.push(nuevoEmpleado); 
        window.alert("Empleado agregado con exito!");
    }
}

function fireEmployee(){

    let contrato = window.prompt("\nElige una opcion:" + "\n1-Medio Tiempo" + "\n2-Tiempo Completo");
    let matricula;

    if(contrato == '1'){
        matricula = window.prompt("Escribe el ID del empleado que eliminaras: ");
        partTime = partTime.filter(employee => employee.id !== matricula);
        window.alert("Empleado eliminado con exito!");
        console.log(partTime);
    }
    else if(contrato == '2'){ 
        matricula = window.prompt("Escribe el ID del empleado que eliminaras: ");
        fullTime = fullTime.filter(employee => employee.id !== matricula);
        window.alert("Empleado eliminado con exito!");
        console.log(fullTime);
    }
}

function main(){
    opciones = ["\n1-Mostrar Info de empleados", "\n2-Dar de alta un empleado", "\n3-Dar de baja un empleado"];

    let sistema = window.prompt("Elige una opcion: " + opciones);
    let opcion;

    switch(sistema){

        case '1':
            console.log("\n");
            opcion = window.prompt("\nElige una opcion:" + "\n1-Medio Tiempo" + "\n2-Tiempo Completo");
            if(opcion == '1'){
                console.log("Empleados Medio Tiempo: ");
                console.log(partTime);
            }
            else if(opcion == '2'){
                console.log("Empleados Tiempo Completo: ");
                console.log(fullTime);
            }
            break;
        case '2':
            addEmployee();
            break;
        case '3':
            fireEmployee();
            break;
        default:
            console.error("Hiciste algo mal");
            break;   
    }

}

while(cycle){
    main();
    continuar();
}



/*
let listaEmpleados = [
    { id: 1, nombre: 'Empleado 1' },
    { id: 2, nombre: 'Empleado 2' },
    { id: 3, nombre: 'Empleado 3' }
  ];
  
  let idAEliminar = 2; // ID del empleado que deseas eliminar
  
  // Crear un nuevo array excluyendo el empleado con el ID especificado
  listaEmpleados = listaEmpleados.filter(empleado => empleado.id !== idAEliminar);
  
  console.log(listaEmpleados); // Muestra la lista sin el empleado con ID 2


  let num1 = parseInt(window.prompt("escribe un numero: "));
  let num2 = parseInt(window.prompt("escribe otro numero: "));
  resultado = num1 + num2;

  window.alert(num1 + "+" + num2 + "= " +resultado);

  */