
import ambientSound from "../Audio/ambient-128950.mp3";

export default function chats() {
  
  return (
    <div className="chats">
       <div className="header">
         <h1>salom</h1>
         <p>njbshbcjj</p>
       </div>
       <div className="main">
        
        <p className="userchats">Asalomu alaykum</p>
        <p className="userchats">Asalomu alaykum</p>
        <p className="userchats">Asalomu alaykum</p>
        <p className="userchats">Asalomu alaykum</p>
        <p className="userchats">Asalomu alaykum</p>

        <p className="men">salom</p>
        <p className="men">salom</p>
        <p className="men">salom</p>
        <p className="men">salom</p>
        <p className="men">salom</p>
        <p className="men">salom</p>
        <p className="men">salom</p>

        <p className="men">salom</p>
        <p className="men">salom</p>


        
       </div>
       <div className="footer">
         <input  type="text" />
         <i className='bx bx-smile'></i>
         <audio controls>
      <source src={ambientSound} type="audio/mp3" />
    </audio>
       </div>
    </div>
  )
}
