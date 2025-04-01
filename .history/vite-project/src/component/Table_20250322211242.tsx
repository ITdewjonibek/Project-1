import { Narxlar} from "../App"

interface Props{
    narx:Narxlar[];
}

export default function Table({narx}:Props) {
  return (
    <div className="table">
        <h1>xscdc</h1>
        {
           <div className="clop">
             narx.map((tans)=>
             <h4>{tans.title}</h4>
            )
           </div>
        }
        
      </div>
  )
}
