// import { useState } from "react";
// import ambientSound from "../Audio/ambient-128950.mp3";
// interface chats{
//   message:string,
// }

// export default function chats(props:Props) {
//   const [chats,setchats]=useState<chats[]>([
//         {
//           message:'cdceeff'
//         }
//   ])
//   return (
//     <div className="chats">
//        <div className="header">
//          <h1>salom</h1>
//          <p>njbshbcjj</p>
//        </div>
//        <div className="main">
//         <p >{props.message}</p>
//        </div>
//        <div className="footer">
//          <input value={chats} onChange={(e)=>setchats(e.target.value)} type="text" />
//          <i className='bx bx-smile'></i>
//          <audio controls>
//       <source src={ambientSound} type="audio/mp3" />
//     </audio>
//        </div>
//     </div>
//   )
// }
import { useState, useEffect, useRef } from "react";
import ambientSound from "../Audio/ambient-128950.mp3";

interface ChatMessage {
  message: string;
  sender: "user" | "bot";
}

export default function Chats() {
  const [chats, setChats] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const addChat = () => {
    if (newMessage.trim() === "") return;

    const userMessage: ChatMessage = { message: newMessage, sender: "user" };
    setChats((prevChats) => [...prevChats, userMessage]);
    setNewMessage("");

    setTimeout(() => {
      const botMessage: ChatMessage = { message: "Bot: Salom! Qanday yordam bera olaman?", sender: "bot" };
      setChats((prevChats) => [...prevChats, botMessage]);
    }, 1000);
  };

  // Chat avtomatik pastga scroll bo‘lishi uchun
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chats]);

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>Chat</h1>
        <p>Foydalanuvchi va bot suhbatlashadi</p>
      </div>

      <div className="chat-messages" ref={chatContainerRef}>
        {chats.map((chat, index) => (
          <div key={index} className={`chat-bubble ${chat.sender}`}>
            <p>{chat.message}</p>
          </div>
        ))}
      </div>

      <div className="chat-footer">
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          type="text"
          placeholder="Xabar yozing..."
        />
        <button onClick={addChat}>➕ Yuborish</button>
        <audio controls>
          <source src={ambientSound} type="audio/mp3" />
        </audio>
      </div>

    </div>
  );
}
