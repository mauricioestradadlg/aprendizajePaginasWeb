

/*

? -> IF

: -> ELSE

*/
import PropTypes from 'prop-types';

function Saludos(props){

    const bienvenida = <h2 className ="bienvenida">Bienvenido {props.usuario}</h2>
    
    const registro = <h2 className ="registro">No estas registrado</h2>

    return(props.registrado ? bienvenida : registro);
}

Saludos.proptypes = {
    registrado: PropTypes.bool,
    usuario: PropTypes.string,
}

Saludos.defaultProps = {
    registrado: false,
    usuario: "Invitado",
}

export default Saludos