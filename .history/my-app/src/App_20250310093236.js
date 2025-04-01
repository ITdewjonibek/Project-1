import React from 'react'



let users=['hello','men','sen']
let obj={
    name:'Jonibek'
}
export default function App() {
  return (
    <div>
        <tr>
                          <th scope="col">#</th>
                          <th scope="col">First</th>
                          <th scope="col">Last</th>
                          <th scope="col">Handle</th>
                        </tr>
        {
            
            users.map(
                     
                      user=><table class="table">
                      <thead>
                        
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">1</th>
                          <td>{user}</td>
                          <td>{user}</td>
                          <td>{user}</td>
                        </tr>
                      </tbody>
                    </table>
                     )
            
        }
        <h3>{obj.name}</h3>
    </div>
  )
}
