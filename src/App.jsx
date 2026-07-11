import React from 'react'
import Home from './pages/Home'
import Navbar from './component/Navbar'
import { Route, Routes } from 'react-router-dom'
import AboutUs from './component/about/AboutUs'

function App() {
  return (
    <div>
      <Navbar /> 
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<AboutUs />} />
      </Routes>   
    </div> 
  )
}

export default App

