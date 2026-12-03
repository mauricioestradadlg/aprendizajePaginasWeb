/*

React hook: Funcion especial que permite a los componentes funcionales
usar metodos de React sin escribir componentes de clases
(useState, useEffect, useContext, useReducer, useCallback, etc)

useState(): Un hook de React que permite la creacion de una variable
y un setter para actualizar su valor en el DOM virtual 
(name, setName)

*/
import Componente from './Componente.jsx'
import Counter from './Counter.jsx'

function App() {
  
  return (
    <>
      <Componente/><br/><br/>
      <Counter/>
    </>
      
  )
}

export default App
