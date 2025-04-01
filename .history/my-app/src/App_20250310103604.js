import React, { useState } from 'react'



export default function App() {
    const [name,setName]=useState(Number(name))
    const [index,setindex]=useState(0+Number(name))
    const cheng=()=>{
        setName(Number(name))
    }
    const indexplus=()=>{
        setindex(index+name)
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
