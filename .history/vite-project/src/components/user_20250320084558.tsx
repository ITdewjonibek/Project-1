"use client";
import { User } from "../App"
import { Button} from "flowbite-react";
import { useState } from "react";
import { Modal } from "flowbite-react";
interface Props {
  users:User[]
}




export default function user(props:Props) {
  const [openModal, setOpenModal] = useState(true);
  return (
    <div className="User">
       
      <Button onClick={() => setOpenModal(true)}>Toggle modal</Button>
       {
        props.users.map(user=><div className="uset" key={user.id}>{user.name}</div>)
       }
    </div>
    
  )
}
