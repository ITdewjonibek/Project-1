import { User } from "../App"
interface Props {
  users:User[]
}

export default function user(props:Props) {
    
  return (
    <div className="User">
       {
        props.users.map(user=><div className="user" key={user.id}>{user.name}</div>)
       }
    </div>
  )
}
