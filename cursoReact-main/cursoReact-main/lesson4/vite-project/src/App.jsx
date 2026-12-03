
import Student from './Student.jsx'

function App() {


  return (
    <>
      <Student nombre = "Mauricio" edad ={20} inscrito={true}/>
      <Student nombre = "Jaob" edad ={18} inscrito={false}/>
      <Student nombre = "Igor" edad ={23} inscrito={true}/>
      <Student nombre = "JP" edad ={20} inscrito={true}/>
      <Student nombre = "Ana" edad ={19} inscrito={false}/>
      <Student/>
    </>
  )
}

export default App
