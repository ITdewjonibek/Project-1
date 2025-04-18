import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Users from './pages/Users';
// import Posts from './pages/Posts';
// import Todos from './pages/Todos';
// import Albom from './pages/Albom'

function Adminpage() {
  return (
    <>
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          
          <Routes>
            <Route path="/" element={<Users />} />
            <Route path="/posts" element={<Posts />} />
            <Route path="/todos" element={<Todos />} />
            <Route path="/Albom" element={<Albom/>}/>
          </Routes>
        </div>
      </div>
    </Router>
   
    
    </>
  );
}

export default Adminpage;
