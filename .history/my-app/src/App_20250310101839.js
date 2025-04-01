import React, { useState } from 'react'



export default function App() {
    const [name,setName]=useState('salom')
    const cheng=()=>{
        setName('menda')
    }
  return (
    <div>
        
    </div>
    <h1>{name}</h1>
  )
}
