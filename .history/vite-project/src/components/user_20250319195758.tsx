 
interface User 
interface Props {
  
}

export default function user(props:Props) {
    
  return (
    <div className="User">
       <h1>{props.user.id}</h1>
    </div>
  )
}
