

function FotoPerfil(){

    const imagenURL = './src/assets/harleyQuinn.jpg';

    //const evento = () => window.alert("Hello World!!!");

    //Evento para que desaparezcan imagenes
    const nulo = (e) => e.target.style.display = "none";

    return(<img onClick={(e) => nulo(e)} src = {imagenURL}></img>);
}

export default FotoPerfil