import React, { useState } from 'react'



export default function App() {
    const [newer,setnewer]=useState({
        name:'jonibek',
        age:'20',
        country:'Uzb',
        mahala:'guliston',
        country :{
          city: {
              street: {
                  name: "Highway 37"
              }
          }
      }
    })
    const draw=()=>{
      newer.name='jamshid'
      newer.age='21'
      newer.country='uzb',
      newer.mahala='kitob',
      newer.country:{
        mahala: {
            age: {
                name: "Highway 37"
            }
        }
    }
      setnewer({...newer})
    }
  return (
    <div className='men'>
        <h3><p>ismi:</p>{newer.name}</h3>
        <h3><p>yoshi:</p>{newer.age}</h3>
        <h3><p>davlat:</p>{newer.country}</h3>
        <h3><p>mahala:</p>{newer.mahala}</h3>

        <button onClick={draw}>edit</button>
    </div>
  )
}
