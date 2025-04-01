
// import { useState } from "react";
// import ambientSound from "../Audio/ambient-128950.mp3";

// interface Massege{
//   id:number,
//   from:number,
//   to:number,
//   time:string
//   text:string
// }

// export default function chats() {
//   const [chats,setchats]=useState<Massege[]>([
//     {
//       id:1,from:1,to:2,time:'12;00',text:'salomm'
//     },
//     {
//       id:2,from:1,to:2,time:'12;00',text:'dddd'
//     },
//     {
//       id:3,from:2,to:1,time:'12;00',text:'njnjnn'
//     }

//   ])
//   function chatbtn(){
    
//   }
//   return (
//     <div className="chats">
//        <div className="header">
//          <h1>salom</h1>
//          <p>njbshbcjj</p>
//        </div>
//        <div className="main">
        
//        {
//         chats.map((messag)=><p {from=1 ? "men":"userchats"}  key={messag.id}>{messag.text}</p>)
//        }


        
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
import { User } from "../App"
import { useState } from "react";
import ambientSound from "../Audio/ambient-128950.mp3";

interface Message {
  id: number;
  from: number;
  to: number;
  time: string;
  text: string;
}

interface Props{
  user:Props
  
}

export default function Chats(props:Props) {
  const [chats, setChats] = useState<Message[]>([
    { id: 1, from: 1, to: 2, time: "12:00", text: "Salom!" },
    { id: 2, from: 1, to: 2, time: "12:01", text: "Qalesiz?" },
    { id: 3, from: 2, to: 1, time: "12:02", text: "Yaxshi, rahmat!" },
    { id: 4, from: 2, to: 1, time: "12:02", text: "Yaxshi, rahmat!" },
    { id: 5, from: 2, to: 1, time: "12:02", text: "Yaxshi, rahmat!" },

  ]);
  const [newMessage, setNewMessage] = useState("");

  function chatbtn() {
    if (newMessage.trim() === "") return;

    const newChat: Message = {
      id: chats.length + 1,
      from: 1,
      to: 2,
      time: new Date().toLocaleTimeString(),
      text: newMessage,
    };

    setChats([...chats, newChat]);
    setNewMessage("");
  }

  return (
    <div className="chats">
      <div className="header">
        <h1>Chat</h1>
        <p>{props.name}</p>
      </div>

      <div className="main">
        {chats.map((message) => (
          <p key={message.id} className={message.from === 1 ? "men" : "userchats"}>
            {message.text} <span className="time">{message.time}</span>
          </p>
        ))}
      </div>

      <div className="footer">
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          type="text"
          placeholder="Xabar yozing..."
        />
        <button onClick={chatbtn}>Yuborish</button>
        <i className="bx bx-smile"></i>
        <audio controls>
          <source src={ambientSound} type="audio/mp3" />
        </audio>
      </div>

    </div>
  );
}
