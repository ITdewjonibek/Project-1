// import { useState } from "react"
// import Todos from "./component/Todos"
// import Chekd from "./component/chekd"

// function App() {
//   const[todos,settodos]=useState([
//     {id:1,title:'salom',complited:true},
//     {id:2,title:'men',complited:false}
//   ])



//   return (
//     <>
//     <Todos id={todos} />
//     <Chekd/>
//     </>
//   )
// }

// export default App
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
      {/* Birinchi elementning id sini Chekd ga uzatamiz */}
      <Chekd id={todos[0].id} />
    </>
  );
}

export default App;
