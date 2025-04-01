import { useState } from "react";
import ambientSound from "../Audio/ambient-128950.mp3";
interface chats{
  message:string
}
export default function chats() {
  const [chats,setchats]=useState([
        {
          message:'cdceeff'
        }
  ])
  return (
    <div className="chats">
       <div className="header">
         <h1>salom</h1>
         <p>njbshbcjj</p>
       </div>
       <div className="main">
        <p>{chats.message}</p>
       </div>
       <div className="footer">
         <input type="text" />
         <i className='bx bx-smile'></i>
         <audio controls>
      <source src={ambientSound} type="audio/mp3" />
    </audio>
       </div>
    </div>
  )
}
