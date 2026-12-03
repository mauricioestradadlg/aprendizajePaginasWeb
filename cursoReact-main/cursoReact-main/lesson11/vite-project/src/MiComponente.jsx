/*Funcion de actualizacion: Una funcion es pasada como argumento para
el setter, por ejemplo:

setAño(funcion de flecha)

*/
import React, { useState } from 'react';

function MiComponente(){

    const [contar, setContar] = useState(0);

    function incrementar(){
        setContar(contar + 1);
    }

    function decrementar(){
        setContar(contar - 1);
    }

    function resetear(){
        setContar(0);
    }

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={decrement}>Decrement</button><br/>
            <button onClick={reset}>Reset</button><br/>
            <button onClick={increment}>Increment</button>
        </div>
      );
}

export default MiComponente