import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './Page/Signup';
import Login from './Page/Login';
import Dashboard from './Page/Dashboard';

function App() {
  return (
    <BrowserRouter>
     <Routes>
       <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
     </Routes>
  
    </BrowserRouter>
  )
}

export default App
