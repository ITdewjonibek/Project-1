import { User } from "../App"
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

interface Props {
  users:User[]
}




export default function user(props:Props) {
  
  return (
    <div className="User">
     
      
       {
        props.users.map(user=><div className="uset" key={user.id}>{user.name}</div>)
       }
    </div>
    
  )
}
