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
import { useState } from "react";
import ambientSound from "../Audio/ambient-128950.mp3";

interface ChatMessage {
  message: string;
  sender: "user" | "bot";
}

export default function Chats() {
  const [chats, setChats] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");

  const addChat = () => {
    if (newMessage.trim() === "") return;

    // Foydalanuvchi xabarini qo‘shish
    const userMessage: ChatMessage = { message: newMessage, sender: "user" };
    setChats((prevChats) => [...prevChats, userMessage]);
    setNewMessage("");

    // Botdan avtomatik javob (5 sek. kechikish)
    setTimeout(() => {
      const botMessage: ChatMessage = { message: "Bot: Salom! Qanday yordam bera olaman?", sender: "bot" };
      setChats((prevChats) => [...prevChats, botMessage]);
    }, 1000);
  };

  return (
    <div className="chats">
      <div className="header">
        <h1>Chat</h1>
        <p>Foydalanuvchi va bot suhbatlashadi</p>
      </div>

      <div className="main">
        {chats.map((chat, index) => (
          <p key={index} className={`chat-message ${chat.sender}`}>
            <strong>{chat.sender === "user" ? "Siz" : "Bot"}:</strong> {chat.message}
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
        <button onClick={addChat}>➕ Yuborish</button>
        <audio controls>
          <source src={ambientSound} type="audio/mp3" />
        </audio>
      </div>

      <style>
        {`
          .chats {
            width: 300px;
            margin: auto;
            border: 1px solid #ddd;
            border-radius: 10px;
            padding: 10px;
          }
          .main {
            height: 300px;
            overflow-y: auto;
            padding: 10px;
            border-bottom: 1px solid #ddd;
          }
          .chat-message {
            padding: 5px 10px;
            border-radius: 10px;
            margin: 5px 0;
          }
          .chat-message.user {
            background: #007bff;
            color: white;
            text-align: right;
          }
          .chat-message.bot {
            background: #ddd;
            text-align: left;
          }
          .footer {
            display: flex;
            gap: 5px;
            padding: 10px;
          }
          input {
            flex: 1;
            padding: 5px;
          }
        `}
      </style>
    </div>
  );
}
