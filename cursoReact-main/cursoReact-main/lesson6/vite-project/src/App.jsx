import Lista from './Lista.jsx'
import Lista2 from './Lista2.jsx'


function App() {

  const videojuegos = [
    {id: 1000, nombre: "Suicide Squad", precio: 599},
    {id: 1001, nombre: "The Last of Us", precio: 999},
    {id: 1002, nombre: "God of War", precio: 799},
    {id: 1003, nombre: "Spiderman", precio: 899},
    {id: 1004, nombre: "Uncharted", precio: 699}];


  const componentesPC = [

    {id: 1005, nombre: "AMD Ryzen 5 5600G", precio: 3000},
    {id: 1006, nombre: "NVIDIA RTX 4060", precio: 6599},
    {id: 1007, nombre: "Memoria RAM 32GB", precio: 1899},
    {id: 1008, nombre: "Bocinas PC Gamer", precio: 599},];

  return(
    <>
      {videojuegos.length > 0 ? <Lista2 articulos={videojuegos} categoria = "Videojuegos"/> : null}
      {componentesPC.length > 0 ? <Lista2 articulos={componentesPC} categoria = "Hardware"/> : null}
    </>);

   //return(<Lista2 articulos={productos} categoria = "Videojuegos"/>);
  //return (<Lista/>);
}

export default App
