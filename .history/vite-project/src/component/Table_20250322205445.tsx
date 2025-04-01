import { Narxlar} from "../App"

interface Props{
    narx:Narxlar[];
}

export default function Table({narx}:Props) {
  return (
    <div className="table">
        <h1>xscdc</h1>
        <div className="card" style={{display:'flex',justifyContent:'space-between',padding:'0px 10px',alignItems:'center'}}>
                {
                    narx.map((narxs)=>
                     <h4>{narxs.title}</h4>
                    )
                }
            <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
            <span style={{backgroundColor:'blue',borderRadius:'10px',color:'white',width:'40px',textAlign:'center'}} >20$</span>
            <i className='bx bx-message-x' style={{fontSize:'20px'}}></i>
            </div>
            
        </div>
        <div className="card" style={{display:'flex',justifyContent:'space-between',padding:'0px 10px',alignItems:'center'}}>
            <h4>shopping</h4>
            <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
            <span style={{backgroundColor:'blue',borderRadius:'10px',color:'white',width:'40px',textAlign:'center'}} >20$</span>
            <i className='bx bx-message-x' style={{fontSize:'20px'}}></i>
            </div>
            
        </div>
        <div className="card" style={{display:'flex',justifyContent:'space-between',padding:'0px 10px',alignItems:'center'}}>
            <h4>shopping</h4>
            <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
            <span style={{backgroundColor:'blue',borderRadius:'10px',color:'white',width:'40px',textAlign:'center'}} >20$</span>
            <i className='bx bx-message-x' style={{fontSize:'20px'}}></i>
            </div>
            
        </div>
        <div className="card" style={{display:'flex',justifyContent:'space-between',padding:'0px 10px',alignItems:'center'}}>
            <h4>shopping</h4>
            <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
            <span style={{backgroundColor:'blue',borderRadius:'10px',color:'white',width:'40px',textAlign:'center'}} >20$</span>
            <i className='bx bx-message-x' style={{fontSize:'20px'}}></i>
            </div>
            
        </div>
      </div>
  )
}
