import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./App.js";
import headtwo from "./headtwo.js";
import './All.css'
import './header.css'
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Header />
    <headtwo></headtwo>
  </React.StrictMode>
);
