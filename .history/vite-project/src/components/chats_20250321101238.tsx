
// import { useState } from "react";
// import ambientSound from "../Audio/ambient-128950.mp3";



// export default function chats() {
//   const [chats,setchats]=useState('')
//   function chatbtn(){
    
//   }
//   return (
//     <div className="chats">
//        <div className="header">
//          <h1>salom</h1>
//          <p>njbshbcjj</p>
//        </div>
//        <div className="main">
        
//         <p className="userchats">Asalomu alaykum</p>
//         <p className="userchats">{chats}</p>
//         <p className="userchats">men Firdavs man</p>
//         <p className="userchats">kechagi darsni qildizmi</p>

//         <p className="men">Asalomu alaykum valeykum asalom</p>
//         <p className="men">ha tanidim</p>
//         <p className="men">ha qildim vazifani</p>


        
//        </div>
//        <div className="footer">
//          <input value={chats} onChange={(e)=>setchats(e.target.value)} type="text" />
//          <button onClick={chatbtn}></button>
//          <i className='bx bx-smile'></i>
//          <audio controls>
//       <source src={ambientSound} type="audio/mp3" />
//     </audio>
//        </div>
//     </div>
//   )
// }
import { useState } from "react";
import ambientSound from "../Audio/ambient-128950.mp3";

export default function Chats() {
  const [chats, setChats] = useState<{ message: string; sender: "user" | "men" }[]>([]);
  const [newMessage, setNewMessage] = useState("");

  function chatbtn() {
    if (newMessage.trim() === "") return;

    // Yangi xabarni qo'shish
    setChats([...chats, { message: newMessage, sender: "men" }]);
    setNewMessage("");
  }

  return (
    <div className="chats">
      <div className="header">
        <h1>Chat</h1>
        <p>Do‘stingiz bilan suhbat</p>
      </div>

      <div className="main">
      <p className="userchats">Asalomu alaykum</p>
      <p className="userchats">Asalomu alaykum</p>
      <p className="userchats">Asalomu alaykum</p>
      <p className="userchats">Asalomu alaykum</p>


        {chats.map((chat, index) => (
          <p key={index} className={chat.sender}>{chat.message}</p>
        ))}
      </div>

      <div className="footer">
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          type="text"
          placeholder="Xabar yozing..."
        />
        <button onClick={chatbtn}>📩 Yuborish</button>
        <i className="bx bx-smile"></i>
        <audio controls>
          <source src={ambientSound} type="audio/mp3" />
        </audio>
      </div>

      
    </div>
  );
}
