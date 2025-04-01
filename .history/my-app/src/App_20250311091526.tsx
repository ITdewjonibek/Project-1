import React, { useState } from 'react'



export default function App() {
    const [nemwer,setnewer]=useState({
        name:'jonibek',
        age:'20',
        country:'Uzb'
    })
  return (
    <div>
        <h1>{setnewer}</h1>
    </div>
  )
}
