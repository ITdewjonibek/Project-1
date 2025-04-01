import React from 'react'



let users=['hello','men','sen']
let obj={
    name:'Jonibek'
}
export default function App() {
  return (
    <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">First</th>
                          <th scope="col">Last</th>
                          <th scope="col">Handle</th>
                        </tr>
                      </thead>
    <div>
        
        {
            users.map(
                      user=><table class="table">
                      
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
    </div>
  )
}
