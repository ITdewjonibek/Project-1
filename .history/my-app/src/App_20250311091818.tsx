import React, { useState } from 'react'



export default function App() {
    const [newer,setnewer]=useState({
        name:'jonibek',
        age:'20',
        country:'Uzb'
    })
  return (
    <div>
        <h3>{newer.name}</h1>
        <h3>{newer.age}</h1>
        <h1>{newer.country}</h1>
    </div>
  )
}
