import React from 'react'

export default function App() {
  const [user,setuser]=setuser({
    
  })
  function adduser(){
    user.push({
      id:user.length+1,
      first:'Jonibek',
      Last:"Jo'rayev",
      age:user.length+1
      
    })
    setuser([...user])
  }
  return (
    <>
    <button onClick={adduser}>add</button>
    <table class="table ">
  <thead>
    <tr>
      <th scope="col" >#</th>
      <th scope="col">First</th>
      <th scope="col">Last</th>
      <th scope="col">age</th>
    </tr>
  </thead>
  <tbody>
      {
        user.map((userd))=> <th key={userd.id}>
<th class="table-primary" scope="row">{user.id}</th>
      <td class="table-primary">{user.first}</td>
      <td class="table-primary">{user.Last}</td>
      <td class="table-primary">{user.age}</td> 
      
          
        </th>
      }

      
    
  </tbody>
</table>
    </>
    
  )
}
