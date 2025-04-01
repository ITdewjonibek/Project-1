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
            <div></div>
            )
        }
        
      </div>
  )
}
