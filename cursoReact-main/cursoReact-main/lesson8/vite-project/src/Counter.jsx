//Programa para contar Numeros usando useState

import React, {useState} from 'react';

function Counter(){

    const [contar, setContar] = useState(0);

    const incrementar = () => {
        setContar(contar + 1);
    }

    const decrementar = () => {
        setContar(contar - 1);
    }

    const resetear = () => {
        setContar(0);
    }

    return(
        <div className = "counter-container">
            <p className='contar-display'>{contar}</p>
            <button className = "counter-boton" onClick={incrementar}>Incrementar</button><br/>
            <button className = "counter-boton" onClick={decrementar}>Decrementar</button><br/>
            <button className = "counter-boton" onClick={resetear}>Resetear</button>
        </div>
    );
}

export default Counter