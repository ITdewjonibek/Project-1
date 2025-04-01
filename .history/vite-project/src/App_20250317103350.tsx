
import { useState } from "react";
import Todos from "./component/Todos";
import Chekd from "./component/chekd";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, title: "salom", complited: true },
    { id: 2, title: "men", complited: false }
  ]);

  return (
    <>
      <Todos id={todos} />
    
      <Chekd id={todos[1].title} />
    </>
  );
}

export default App;
