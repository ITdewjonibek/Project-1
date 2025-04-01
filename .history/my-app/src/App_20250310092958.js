import React from 'react'



let users=['hello','men','sen']
let obj={
    name:'Jonibek'
}
export default function App() {
  return (
    <div>
        {
            users.map(
                      user=><h1>{user}</h1>
                     )
            
        }
        <h3>{obj.name}</h3>
    </div>
  )
}
