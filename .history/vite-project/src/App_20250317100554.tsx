import { useState } from "react"
import Todos from "./component/Todos.tsx"

function App() {
  const[todos,settodos]=useState([
    {id:1,title:'salom',complited:true},
    {id:2,title:'men',complited:false}
  ])


  return (
    <div>
      <h2>salom</h2>
    </div>
  )
}

export default App
