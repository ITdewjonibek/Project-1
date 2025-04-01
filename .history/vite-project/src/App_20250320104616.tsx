// import { useState } from "react";
// import Chats from "./components/Chats";
// import User from "./components/User";
// import 'bootstrap/dist/css/bootstrap.min.css';
// export interface User {
//    id:number,
//    name:string,
//    phone:string
// }

// export default function App() {

//   const [user,setuser]=useState<User[]>([
//     {id:1,name:'Save message',phone:'+998946758343'},
//     {id:2,name:'Jamshid',phone:'+998936453784'},
//     {id:3,name:'Ali',phone:'+998975943239'}
// ])

// function addusers(us:User){
//   user.push(us)
//   setuser([...user])
// }

//   return (
//     <div className="wrap">
//       <Chats/>
//       <User addusers={addusers} users={user}/>
//     </div>
//   );
// }
import { user, useState } from "react";
import Chats from "./components/Chats";
import User from "./components/User";
import "bootstrap/dist/css/bootstrap.min.css";

export interface User {
  id: number;
  name: string;
  phone: string;
}

export default function App() {
  const [user, setUser] = useState<User[]>([
    { id: 1, name: "Save message", phone: "+998946758343" },
    { id: 2, name: "Jamshid", phone: "+998936453784" },
    { id: 3, name: "Ali", phone: "+998975943239" },
  ]);

  function addusers(us: User) {
    setUser((prevUsers) => [...prevUsers, us]); // `push` ishlatmasdan yangi massiv yaratamiz
  }

  return (
    <div className="wrap">
      <Chats />
      <User addusers={addusers} users={user} />
    </div>
  );
}
