// import { useState } from "react";
// import ambientSound from "../Audio/ambient-128950.mp3";
// interface Props{
//   message:string,
//   chats:string
// }
// export default function chats(props:Props) {
//   const [chats,setchats]=useState([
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
