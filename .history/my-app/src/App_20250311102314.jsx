import React from 'react'

export default function App() {
  return (
    <table class="table ">
  <thead>
    <tr>
      <th scope="col" >#</th>
      <th scope="col">First</th>
      <th scope="col">Last</th>
      <th scope="col">Handle</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th class="table-primary" scope="row">1</th>
      <td class="table-primary">Mark</td>
      <td class="table-primary">Otto</td>
      <td class="table-primary">@mdo</td>
    </tr>
    <tr>
      <th scope="row">2</th>
      <td>Jacob</td>
      <td>Thornton</td>
      <td>@fat</td>
    </tr>
    <tr>
      <th class="table-primary" scope="row">3</th>
      <td class="table-primary" colspan="2">Larry the Bird</td>
      <td class="table-primary">@twitter</td>
    </tr>
  </tbody>
</table>
  )
}
