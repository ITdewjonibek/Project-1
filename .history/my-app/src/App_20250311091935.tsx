import React, { useState } from 'react'



export default function App() {
    const [newer,setnewer]=useState({
        name:'jonibek',
        age:'20',
        country:'Uzb'
    })
  return (
    <div class='men'>
        <h3 cl>{newer.name}</h3>
        <h3>{newer.age}</h3>
        <h3>{newer.country}</h3>
    </div>
  )
}
