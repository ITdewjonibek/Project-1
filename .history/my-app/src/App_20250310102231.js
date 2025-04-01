import React, { useState } from 'react'



export default function App() {
    const [name,setName]=useState('salom')
    const [index,setindex]=useState(0)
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
