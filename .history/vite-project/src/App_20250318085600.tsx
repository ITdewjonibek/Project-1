
import { useState } from "react";

function App() {
  

  return (
    <>
      <Todos id={todos} />

      <Chekd id={todos[1].title} />
    </>
  );
}

export default App;
