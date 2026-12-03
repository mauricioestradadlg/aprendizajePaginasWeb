/*

Condicionales Renderizados:

-Son metodos que te permiten renderizar
una funcion en especifico bajo ciertas condiciones
(Mostrar, esconder o cambiar componentes)

*/

import Saludos from './Saludos.jsx'

function App() {


  return (
    <>
      <Saludos registrado={true} usuario = "Mauricio"/>
      <Saludos registrado={false} usuario = "Mauricio"/>
      <Saludos registrado = {true}/>
      <Saludos/>
    </>
  )
}

export default App
