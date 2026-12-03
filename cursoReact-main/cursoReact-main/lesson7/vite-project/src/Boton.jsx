//Eventos de Click con Parametros
function Boton(){

    const efectoClick = (nombre) => window.alert("Hola " + nombre);

    return(<button onClick={() => efectoClick("Mauricio")}>HAZ CLICK AQUI😁</button>);
}
export default Boton