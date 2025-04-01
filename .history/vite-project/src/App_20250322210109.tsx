import { useState } from "react"
import Flex from "./component/Flex"
import Table from "./component/Table"

export interface Narxlar{
  id:number,
  title:string,
  amount:number
}

export default function App(){
  const [narx,setnarx]=useState<Narxlar[]>([
    {
       id:1,
       title:'mjnjn',
       amount:200
    },
    {
      id:2,
      title:'mjnjn',
      amount:300
   },
   {
    id:3,
    title:'mjnjn',
    amount:500
 }
  ])

  return (
    <div className="center">
      <Flex></Flex>
      {/* <Table narx={narx}></Table> */}
    </div>

  )
}
