import { useState } from "react";
import Chats from "./components/Chats";
import User from "./components/User";
import { Button} from "flowbite-react";
import { useState } from "react";
import { Modal } from "flowbite-react";
export interface User {
   id:number,
   name:string,
   phone:string
}

export default function App() {
    
  const [user,setuser]=useState<User[]>([
    {id:1,name:'Save message',phone:'+998946758343'},
    {id:2,name:'Jamshid',phone:'+998936453784'},
    {id:3,name:'Ali',phone:'+998975943239'}
])

  return (
    <div className="wrap">
      <Chats/>
      <User users={user}/>
    </div>
  );
}
