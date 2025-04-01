import ambientSound from "../Audio/ambient-128950.mp3";
export default function chats() {
  return (
    <div className="chats">
       <div className="header">
         <h1>salom</h1>
         <p>njbshbcjj</p>
       </div>
       <div className="main"></div>
       <div className="footer">
         <input type="text" />
         <i className='bx bx-smile'></i>
         <audio useCallback((val) => {
          
         }, []););
         >
      <source src={ambientSound} type="audio/mp3" />
      Brauzeringiz ushbu audio formatni qo‘llab-quvvatlamaydi.
    </audio>
       </div>
    </div>
  )
}
