// Operadores Logicos en JavaScript

function space(){
    console.log("\n");
}

//AND

const edad = 20;
const student = true;



if (edad >= 18 && student) {
  console.log("Operador AND: ")  
  console.log("Eres mayor de edad y eres estudiante.");
}

space();


//OR 

const weekend = true;
const holiday = false;

if (weekend || holiday) {
  console.log("Operador OR: ") 
  console.log("Tienes el dia libre!");
}

space();


//NOT


const calor = false;

if (!calor) {
  console.log("Operador NOT: ") 
  console.log("Hace frio! ");
}

