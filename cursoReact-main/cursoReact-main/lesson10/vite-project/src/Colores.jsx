/*

Pagina Web para seleccionar Colores
usando React

*/


import React, {useState} from 'react';

function Colores(){

    const [color, setColor] = useState("FFFFFF");

    function cambioColor(event){
        setColor(event.target.value);
    }

    return(
    <div className='colorContainer'>
        <h1>Selecciona un Color</h1>
        <div className ="colorDisplay" style={{backgroundColor : color}}>
            <p>Color seleccionado: {color}</p>
        </div>
        <label>Selecciona un color: </label>
        <input type = "color" value ={color} onChange={cambioColor}/>
    </div>);
};

export default Colores