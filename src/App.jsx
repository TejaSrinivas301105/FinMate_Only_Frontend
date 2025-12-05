import { useState } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import Home from './Lohin_signup/Home';
import SignUp from './Lohin_signup/Signup';
import Login from './Lohin_signup/login';
import TotalContent from './components/TotalContent';

function App() {
  const [activepage, setactivepage] = useState('Dashboard')
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
       {!isOpen && <TotalContent  setactivepage={setactivepage} activepage={activepage} /> } 

     {isOpen && <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login toggle={isOpen} /> } />
        </Routes>
      </Router>}
    </>
  )
}

export default App
