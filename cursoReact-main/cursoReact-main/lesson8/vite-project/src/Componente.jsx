import React, {useState} from 'react';

//Aplicacion de UseState en React



function Componente() {

    //Arreglos de las Variables
    const [nombre, setNombre] = useState("Invitado"); //Valores por default
    const [edad, setEdad] = useState(0);
    const [inscrito, setInscrito] = useState(false);

    //Funciones de cada variable

    const inscripcion = () => {
        setInscrito(!inscrito);
    }

    const actualizarNombre = () => {
        setNombre("Mauricio");
    }

    const incrementarEdad = () => {
        setEdad(edad + 1);
    }

    //Lo que se veria en el FrontEnd
    return(
        <div>
            <p>Nombre: {nombre}</p>
            <button onClick={actualizarNombre}> Set Nombre </button><br/>

            <p>Edad: {edad}</p>
            <button onClick={incrementarEdad}> Set Edad </button><br/>

            <p>Inscrito: {inscrito ? "Si" : "No"}</p>
            <button onClick={inscripcion}> Set Inscripcion </button><br/>
        </div>
    );
  }
  
  export default Componente
  