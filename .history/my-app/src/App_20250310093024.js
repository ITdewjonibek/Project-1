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
                      user=><table class="table">
                      <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">First</th>
                          <th scope="col">Last</th>
                          <th scope="col">Handle</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">1</th>
                          <td>Mark</td>
                          <td>Otto</td>
                          <td>@mdo</td>
                        </tr>
                        
                      </tbody>
                    </table>
                     )
            
        }
        <h3>{obj.name}</h3>
    </div>
  )
}
