import { User } from "../App"
interface Props {
  users:User[]
}



export default function user(props:Props) {
    
  return (
    <div className="User">
      <button className="btn">save</button>
       {
        props.users.map(user=><div className="uset" key={user.id}>{user.name}</div>)
       }
       {
        
       }

       
    </div>
    
  )
}
