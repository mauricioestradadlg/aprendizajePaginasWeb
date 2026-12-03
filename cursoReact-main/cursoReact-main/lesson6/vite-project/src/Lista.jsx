//Listas Renderizadas en React

function Lista(){

    
    const frutas = ["manzana", "naranja", "platano", "coco", "piña"];
    

    const listaFrutas = frutas.map(fruta => <li>{fruta}</li>);

    const junkFoods = [

    {id: 1, nombre: "pasta", calorias: 300},
    {id: 2, nombre: "pizza", calorias: 400},
    {id: 3, nombre: "lasagna", calorias: 500},
    {id: 4, nombre: "hamburguesa", calorias: 600},
    {id: 1, nombre: "pollo frito", calorias: 900}];


    // junkFoods.sort((a, b) => a.nombre.localeCompare(b.nombre)); {ORDENAR ALFABETICAMENTE}
    // junkFoods.sort((a, b) => b.nombre.localeCompare(a.nombre)); {ORDENAR ALFABETICAMENTE AL REVEZ}
    // junkFoods.sort((a, b) => b.calorias - a.calorias); {ORDENAR POR NUMEROS DE MAYOR A MENOR}
    // junkFoods.sort((a, b) => a.calorias - b.calorias); {ORDENAR POR NUMEROS DE MENOR A MAYOR}

   //const misCalorias = junkFoods.filter(junkFood => junkFood.calorias < 500); //{Filtrar por datos especificos [EJEMPLO] }
   //const misCalorias = junkFoods.filter(junkFood => junkFood.calorias > 500); //{Filtrar por datos especificos [EJEMPLO] }
   // Reemplazar "junkFoods" y "junkFood" por "misCalorias" y "misCaloria"

    const junkList = junkFoods.map(junkFood => 
        <li key={junkFood.id}>
        {junkFood.nombre}: &nbsp;
        <b>{junkFood.calorias}</b></li>);
    /*
    junkFoods.map(junkFood => 
        <li key={junkFood.id}>
        {junkFood.nombre}: &nbsp;
        <b>{junkFood.calorias}</b></li>);
    */
    
    /*
    misCalorias.map(misCaloria => 
    <li key={misCaloria.id}>
    {misCaloria.nombre}: &nbsp;
    <b>{misCaloria.calorias}</b></li>);
    */

    //{junkList}

    
    return(<ol>{junkList}</ol>);

}

export default Lista