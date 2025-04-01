// import { User } from "../App"
// import { FormEvent, useState } from 'react';
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';

// interface Props {
//   users:User[]
//   addusers:()=>void;
// }




// export default function user(props:Props) {
//   const [show, setShow] = useState(false);
//   const [name,setname]=useState<string>("")
//   const [phone,setphone]=useState<string>("")

//   const handleClose = () => setShow(false);
//   const handleShow = () => setShow(true);

// const slouser=(e:FormEvent)=>{
//     e.preventDefault();
//     let users:User={
//        id:props.users.length+1,
//        name,
//        phone
//     }
//     props.addusers(users)

// }

//   return (
    
//     <div className="User">
//       <Button variant="primary" onClick={handleShow}>
//       Add   
//       </Button>

//       <Modal
//         show={show}
//         onHide={handleClose}
//         backdrop="static"
//         keyboard={false}
//       >
//         <Modal.Header closeButton>
//           <Modal.Title>User add</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <form onSubmit={slouser}>
//           <input value={name} onChange={(e)=>setname(e.target.value)} type="text" className="form-control my-3" placeholder="name" />
//           <input value={phone} onChange={(e)=>setphone(e.target.value)} type="number" className="form-control"  placeholder="phone"/>
//           </form>
          
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//           <Button variant="primary">Add</Button>
//         </Modal.Footer>
//       </Modal>
//        {
//         props.users.map(user=><div className="uset" key={user.id}>{user.name}</div>)
//        }
//     </div>
    
//   )
// }

import RadioGroupContext from "@mui/material/RadioGroup/RadioGroupContext";
import { FormEvent, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

interface Props {
  users: User[];
  addusers: (us: User) => void;
}

export default function User(props: Props) {
  const [show, setShow] = useState(false);
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const slouser = (e?: FormEvent) => {
    if (e) e.preventDefault(); // Agar formadan submit bo'lsa, sahifa yangilanmasligi uchun

    if (!name.trim() || !phone.trim()) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    let newUser: User = {
      id: props.users.length + 1,
      name,
      phone,
    };

    props.addusers(newUser); // Foydalanuvchini qo‘shish
    setName(""); // Inputni tozalash
    setPhone(""); // Inputni tozalash
    handleClose(); // Modalni yopish
  };

  return (
    <div className="User">
      <Button variant="primary" onClick={handleShow}>
        Add
      </Button>

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
        <Modal.Header closeButton>
          <Modal.Title>User add</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={slouser}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              className="form-control my-3"
              placeholder="Name"
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="number"
              className="form-control"
              placeholder="Phone"
            />
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => slouser()}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>

      {props.users.map((user) => (
        <div className="user" key={user.id}>
          {user.name} - {user.phone}
        </div>
      ))}
    </div>
  );
}
