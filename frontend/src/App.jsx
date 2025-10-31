import { useState } from 'react'
import './App.css'
import Home from './Component/home'
import Login from './Component/auth/login'
import { Routes, Route } from 'react-router-dom';
import SignUp from './Component/auth/SignUp'
import Dashboard from './Component/dashboard/Dashboard';

function App() {
  

  return (
    <>
      <div>
       <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path = '/signup' element= {<SignUp />} />
      <Route path = '/dashboard' element= {<Dashboard />} />
      </Routes>

       
      </div>
      
    </>
  )
}

export default App
