import React, { useState } from 'react'



export default function App() {
    const [nam,render]=useState(0)
    const [name,setName]=useState(nam)
    const [index,setindex]=useState(0+Number(name))
    const cheng=()=>{
        setName(name)
    }
    const indexplus=()=>{
        setindex(index+name)
    }
    const render=()=>{
        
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
