/*
RETO 12 JAVASCRIPT:

"Suma de Matrices (Presiona 1)",
"Multiplicar Entero por Matriz (Presiona 2)",
"Impresion de Matrix (Presiona 3)",
"Salir del Programa (Presiona 4)"
*/

cycle = true;

function continuar(){

    let seguir = window.prompt("Quieres hacer otra conversion? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if(seguir == "1"){
        console.log("\n");
    }

    else if (seguir == "2"){
        cycle = false;
    }
}

function addMatrix(matrixA, matrixB) 
{
    if (matrixA.length !== matrixB.length || matrixA[0].length !== matrixB[0].length) 
    {
      return "No se pueden sumar las matrices. Las dimensiones no son iguales.";
    }
  
    let result = [];
    for (let i = 0; i < matrixA.length; i++) 
    {
      result[i] = [];
      for (let j = 0; j < matrixA[i].length; j++) {
        result[i][j] = matrixA[i][j] + matrixB[i][j];
      }
    }
    return result;
  }

function IntXMatrix(entero, matrix) 
{
    let result = [];
    for (let i = 0; i < matrix.length; i++) 
    {
      result[i] = [];
      for (let j = 0; j < matrix[i].length; j++) 
      {
        result[i][j] = entero * matrix[i][j];
      }
    }
    return result;
  }

function printMatrix(matrix) 
{
    for (let i = 0; i < matrix.length; i++) 
    {
      console.log(matrix[i].join("\t"));
    }
  }

function matrix(filas, columnas) 
{
    let matriz = [];
    for (let i = 0; i < filas; i++) 
    {
      matriz[i] = [];
      for (let j = 0; j < columnas; j++) 
      {
        let valor = parseFloat(window.prompt(`Ingrese el valor para la posición [${i}][${j}]:`));
        matriz[i][j] = valor;
      }
    }
    return matriz;
  }

function option1()
{
    
    let line1 = parseInt(window.prompt("Ingrese la cantidad de filas para la Matriz 1:"));
    let row1 = parseInt(window.prompt("Ingrese la cantidad de columnas para la Matriz 1:"));

    let matrix1 = matrix(line1, row1);

    let line2 = parseInt(window.prompt("Ingrese la cantidad de filas para la Matriz 2:"));
    let row2 = parseInt(window.prompt("Ingrese la cantidad de columnas para la Matriz 2:"));

    let matrix2 = matrix(line2, row2);

    console.log("Suma de Matrices:");
    let sumaMatrix = addMatrix(matrix1, matrix2);
    printMatrix(sumaMatrix);
}

function option2(){

    let int = parseInt(window.prompt("Ingresa un numero entero:"));
    let line = parseInt(window.prompt("Ingrese la cantidad de filas para la Matriz:"));
    let row = parseInt(window.prompt("Ingrese la cantidad de columnas para la Matriz:"));

    let matriz = matrix(line, row);

    let multiplicacion = IntXMatrix(int, matriz);

    printMatrix(multiplicacion);
}

function option3(){
    let line = parseInt(window.prompt("Ingrese la cantidad de filas para la Matriz:"));
    let row = parseInt(window.prompt("Ingrese la cantidad de columnas para la Matriz:"));

    let matriz = matrix(line, row);

    printMatrix(matriz);
}

function main(){
    opciones = ["\nSuma de Matrices (Presiona 1)","\nMultiplicar Entero por Matriz (Presiona 2)","\nImpresion de Matrix (Presiona 3)","\nSalir del Programa (Presiona 4)"];

    let options = window.prompt("Elige una opcion: " + opciones);

    switch (options){

        case '1':
            console.log("Suma de Matrices");
            console.log("\n");
            option1();
            break;
        case '2':
            console.log("Multiplicar Entero por Matriz");
            console.log("\n");
            option2();
            break; 
        case '3':
            console.log("Impresion de Matrix");
            console.log("\n");
            option3();
            break;  
        case '4':
            cycle = false;  
            break;
        default:
            console.error("Hiciste algo mal!!!");            
    }
}

while(cycle){
    main();
    continuar();
}