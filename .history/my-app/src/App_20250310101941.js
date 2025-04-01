import React, { useState } from 'react'



export default function App() {
    const [name,setName]=useState('salom')
    const cheng=()=>{
        setName('menda')
    }
  return (
    <div>
    <h1>{name}</h1>
      <button onClick={cheng}>o'zgartirish</button>
      <hr></hr>
    </div>
  )
}
