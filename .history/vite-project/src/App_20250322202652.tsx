import { useState } from "react"
import Flex from "./component/Flex"

interface Narxlar{
  id:number,
  title:string,
  amount:number
}

export default function App(){
  const [narx,setnarx]=useState<Narxlar[]>([
    {
       id:1,
       title:string,
       amount:
    }
  ])

  return (
    <div className="center">
      <Flex></Flex>
    </div>

  )
}
