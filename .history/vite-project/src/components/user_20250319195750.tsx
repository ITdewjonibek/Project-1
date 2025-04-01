 
interface User 
interface 

export default function user(props:Prop) {
    
  return (
    <div className="User">
       <h1>{props.user.id}</h1>
    </div>
  )
}
