import imagen from "./assets/image.jpg"

/*

1-Al querer hacer una clase de HTML en React
debes declararla como className ya que "class"
tambien es una palabra reservada en JS

*/

function Card(){
    return(
        <div className = "card">
            <img className="imagenCard" src = {imagen} width = "200" ></img>
            <h2 className="tituloCard">Mauricio Estrada</h2>
            <p className="parrafoCard">Estudiante de Ingenieria en Desarrollo de Software</p>
        </div>
    );
}

export default Card