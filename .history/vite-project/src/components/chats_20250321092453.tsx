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

      <style>
        {`
          .chat-container {
            width: 400px;
            margin: auto;
            border: 1px solid #ddd;
            border-radius: 10px;
            display: flex;
            flex-direction: column;
            height: 500px;
            overflow: hidden;
          }
          .chat-header {
            background: #0084ff;
            color: white;
            padding: 10px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .chat-messages {
            flex: 1;
            overflow-y: auto;
            padding: 10px;
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .chat-bubble {
            max-width: 75%;
            padding: 8px 12px;
            border-radius: 15px;
            font-size: 14px;
            word-wrap: break-word;
          }
          .chat-bubble.user {
            background: #007bff;
            color: white;
            align-self: flex-end;
            text-align: right;
          }
          .chat-bubble.bot {
            background: #ddd;
            align-self: flex-start;
            text-align: left;
          }
          .chat-footer {
            display: flex;
            gap: 5px;
            padding: 10px;
            border-top: 1px solid #ddd;
            background: #f9f9f9;
          }
          input {
            flex: 1;
            padding: 8px;
            border-radius: 5px;
            border: 1px solid #ccc;
          }
          button {
            background: #007bff;
            color: white;
            border: none;
            padding: 8px 12px;
            border-radius: 5px;
            cursor: pointer;
          }
        `}
      </style>
    </div>
  );
}
