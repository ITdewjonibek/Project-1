import { User } from "../App"
interface Props {
  users:User[]
}

export default function user(props:Props) {
    
  return (
    <div className="User">
       <h1>{props.users.Use}</h1>
    </div>
  )
}
