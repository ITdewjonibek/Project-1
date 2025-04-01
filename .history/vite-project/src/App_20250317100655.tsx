import { useState } from "react"
import Todos from "./component/Todos"
import 

function App() {
  const[todos,settodos]=useState([
    {id:1,title:'salom',complited:true},
    {id:2,title:'men',complited:false}
  ])


  return (
    <>
    <Todos/>
    </>
  )
}

export default App
