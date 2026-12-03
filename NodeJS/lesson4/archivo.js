'Declarando JSON en un archivo js'
let objeto = {
  "titulo": "Aprende Backend",
  "vistas": 1000,
  "likes": 100,
  "temas": ["Express JS", "Django", ".NET"],
  "visible": true
}

'Imprime el JSON en formato de arreglo todo derecho en una linea'
let variable = JSON.stringify(objeto);
'console.log(variable);'
'Tipo de dato es string'
'console.log(typeof variable); ' 

let variable2 = JSON.parse(variable);
console.log(variable2); 'Imprime el JSON en formato de objeto'
console.log(typeof variable2); 'Tipo de dato es objeto'