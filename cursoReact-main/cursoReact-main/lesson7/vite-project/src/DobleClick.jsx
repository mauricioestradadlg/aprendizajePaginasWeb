// Funcion de Doble Click en React

function DobleClick(){

    const doubleClick = (e) => e.target.textContent = "Hola Mundo🌐"

    return(<button onDoubleClick={(e) => doubleClick(e)}>👉HAZ DOBLE CLICK</button>);

}
export default DobleClick