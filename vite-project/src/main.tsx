// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import App from "./App.tsx";
// import App2 from "./App2.tsx";
// import { BookProvider } from "./component/Main"; 
// import "./App.css";

// createRoot(document.getElementById("root")!).render(
//   <StrictMode>
//     <BookProvider> 
//       <Router>
//         <Routes>
//           <Route path="/" element={<App />} />
//           <Route path="/App2" element={<App2 />} />
//         </Routes>
//       </Router>
//     </BookProvider>
//   </StrictMode>
// );
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from "./App.tsx";
import App2 from "./App2.tsx";
import { BookProvider } from "./component/Main"; // BookProvider ni import qilamiz
import "./App.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BookProvider> {/* Context butun Router-ni o'rab olishi kerak */}
      <Router>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/App2" element={<App2 />} />
        </Routes>
      </Router>
    </BookProvider>
  </StrictMode>
);
