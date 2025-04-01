"use client";
import { User } from "../App"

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
