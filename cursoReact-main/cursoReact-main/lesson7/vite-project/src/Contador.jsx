
//Eventos de Click usando Condicionales

function Contador(){

    let numeros = 0;

    const efectoClick = (nombre) => {

        if(numeros < 3){
            numeros++;
            window.alert(nombre + " haz hecho click " + numeros + " veces");
        } else {
            window.alert(nombre + " deja de hacer click!!!");
        }
    }

    return(<button onClick={() => efectoClick("Mauricio")}>PICALE AQUI</button>);
}
export default Contador