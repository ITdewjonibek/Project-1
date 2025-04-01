import React, { useState } from 'react';

export default function App() {
  const [user, setUser] = useState([]);

  function addUser() {
    setUser(prevUsers => [
      ...prevUsers,
      {
        id: prevUsers.length + 1,
        first: 'Jonibek',
        last: "Jo'rayev",
        age: prevUsers.length + 1
      }
    ]);
  }

  return (
    <>
      <button onClick={addUser}>Add User</button>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">First</th>
            <th scope="col">Last</th>
            <th scope="col">Age</th>
          </tr>
        </thead>
        <tbody>
          {user.map(userd => (
            <tr key={userd.id}>
              <th className="table-primary" scope="row">{userd.id}</th>
              <td className="table-primary">{userd.first}</td>
              <td className="table-primary">{userd.last}</td>
              <td className="table-primary">{userd.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
