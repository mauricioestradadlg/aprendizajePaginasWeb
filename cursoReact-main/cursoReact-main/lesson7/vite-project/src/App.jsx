import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Boton from './Boton.jsx'
import Button from './Button.jsx'
import Contador from './Contador.jsx'
import DobleClick from './DobleClick.jsx'
import FotoPerfil from './FotoPerfil.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Boton/><br/><br/>
      <Button/><br/><br/>
      <Contador/><br/><br/>
      <DobleClick/><br/><br/>
      <FotoPerfil/><br/><br/>
    </>
  )
}

export default App

