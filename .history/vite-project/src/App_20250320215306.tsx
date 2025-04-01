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
import React, { useState, useRef } from "react";

const VoiceRecorder = () => {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder.current = new MediaRecorder(stream);

    mediaRecorder.current.ondataavailable = (event) => {
      audioChunks.current.push(event.data);
    };

    mediaRecorder.current.onstop = () => {
      const audioBlob = new Blob(audioChunks.current, { type: "audio/ogg" });
      const url = URL.createObjectURL(audioBlob);
      setAudioURL(url);
    };

    audioChunks.current = [];
    mediaRecorder.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorder.current.stop();
    setRecording(false);
  };

  return (
    <div>
      <button onClick={recording ? stopRecording : startRecording}>
        {recording ? "⏹ Stop" : "🎙 Start Recording"}
      </button>

      {audioURL && (
        <audio controls>
          <source src={audioURL} type="audio/ogg" />
        </audio>
      )}
    </div>
  );
};

export default VoiceRecorder;
