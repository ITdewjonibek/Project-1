
import { useState } from "react";
import ambientSound from "../Audio/ambient-128950.mp3";

interface Massege{
  id:number,
  from:number,
  to:number,
  time:string
}

export default function chats() {
  const [chats,setchats]=useState<Massege[]>([
    {
      id:1,from:1,to:2,time:'12;00'
    },
    {
      id:1,from:1,to:2,time:'12;00'
    },
    {
      id:1,from:1,to:2,time:'12;00'
    }

  ])
  function chatbtn(){
    
  }
  return (
    <div className="chats">
       <div className="header">
         <h1>salom</h1>
         <p>njbshbcjj</p>
       </div>
       <div className="main">
        
        <p className="userchats">Asalomu alaykum</p>
        <p className="userchats">{chats}</p>
        <p className="userchats">men Firdavs man</p>
        <p className="userchats">kechagi darsni qildizmi</p>

        <p className="men">Asalomu alaykum valeykum asalom</p>
        <p className="men">ha tanidim</p>
        <p className="men">ha qildim vazifani</p>


        
       </div>
       <div className="footer">
         <input value={chats} onChange={(e)=>setchats(e.target.value)} type="text" />
         <button onClick={chatbtn}></button>
         <i className='bx bx-smile'></i>
         <audio controls>
      <source src={ambientSound} type="audio/mp3" />
    </audio>
       </div>
    </div>
  )
}
