import { Narxlar} from "../App"

interface Props{
    narx:Narxlar[];
}

export default function Table({narx}:Props) {
  return (
    <div className="table">
        <h1>xscdc</h1>
        {
            narx.map((tans)=>
              <div className="clop">
                <h4>{tans.title}</h4>
                <div className="flexbtn">
                    <span>20$</span>
                    <i className='bx bx-message-x'></i>
                </div>
              </div>
            )
        }
        
      </div>
  )
}
