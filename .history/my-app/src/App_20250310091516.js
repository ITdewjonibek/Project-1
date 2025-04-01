import React from 'react'



let users=['hello','men','sen']
export default function App() {
  return (
    <div>
        {
            users.map(index=><h1>{user}</h1>)
        }
    </div>
  )
}
