import React, { useState } from 'react'



export default function App() {
    const [name,setName]=useState('salom')
    const cheng=()=>{
        setName('menda')
    }
  return (
    <h1>{name}</h1>
    <button></button>
  )
}
