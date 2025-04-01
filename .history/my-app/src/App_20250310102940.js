import React, { useState } from 'react'



export default function App() {
    const [name,setName]=useState(0)
    const [index,setindex]=useState(name)
    const cheng=()=>{
        setName('menda')
    }
    const indexplus=()=>{
        setindex(index+1)
    }
  return (
    <div>
    <h1>{name}</h1>
      <button onClick={cheng}>o'zgartirish</button>
      <hr></hr>
      <h2>{index}</h2>
      <button onClick={indexplus}>plus</button>
    </div>
  )
}
