import { User } from "../App"
interface Props {
  users:User[]
}

export default function user(props:Props) {
    
  return (
    <div className="User">
       {
        props.users.map(user=><div className="use" key={user.id}>{user.name}</div>)
       }
    </div>
  )
}
