import {Chats} from "react"
import { useReducer } from "react"

export default function App() {
  return (
    <div className="wrap">
      <Chats/>
      <User/>
    </div>
  )
}
