 
interface Props {
  <users:User></users:User>[]
}

export default function user(props:Props) {
    
  return (
    <div className="User">
       <h1>{props.users.id}</h1>
    </div>
  )
}
