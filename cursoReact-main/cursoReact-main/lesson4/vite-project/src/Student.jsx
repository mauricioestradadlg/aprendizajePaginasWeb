//Props: Son basicamente objetos que puedes crear en React

//PropTypes: Atributos de los props

//DefaultProps: Son los valores que se asignaran en automatico 
// en caso que en un objeto no se pasen argumentos

import PropTypes from 'prop-types' //Importar propTypes al proyecto

function Student(props) {


    return (
      <div className = "student">
        <p>Nombre: {props.nombre}</p>
        <p>Edad: {props.edad}</p>
        <p>Inscrito: {props.inscrito ? "SI" : "NO"}</p>
      </div>
    )
  }

  //Definir propStypes de la funcion

  Student.propTypes ={
    nombre: PropTypes.string,
    edad: PropTypes.number,
    inscrito: PropTypes.bool,
  }

  //Declarando defaultProps

  Student.defaultProps = {
    nombre: "Estudiante Tecmilenio",
    edad: 0,
    inscrito: false
  }
  
  export default Student
  