import React, { useState } from 'react'



export default function App() {
    const [name,setName]=useState(0)
    const [index,setindex]=useState(0+Number(name))
    const cheng=()=>{
        setName(name+1)
    }
    const indexplus=()=>{
        setindex(index+name)
    }
  return (
    <div>
    <h1>{name}</h1>
      <button onClick={()=>{setName(name+1)}}>o'zgartirish</button>
      <hr></hr>
      <h2>{index}</h2>
      <button onClick={indexplus}>plus</button>
    </div>
  )
}
