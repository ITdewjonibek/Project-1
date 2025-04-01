import { User } from "../App"
interface Props {
  users:User[]
}



export default function user(props:Props) {
  <Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="parent-modal-title"
  aria-describedby="parent-modal-description"
>
  <Box sx={{ ...style, width: 400 }}>
    <h2 id="parent-modal-title">Text in a modal</h2>
    <p id="parent-modal-description">
      Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
    </p>
    <ChildModal />
  </Box>
</Modal>
  return (
    <div className="User">
      <button className="btn">save</button>
       {
        props.users.map(user=><div className="uset" key={user.id}>{user.name}</div>)
       }
    </div>
    
  )
}
