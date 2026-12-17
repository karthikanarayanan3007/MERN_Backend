import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/contact'
import NavBar from '../component/NavBar'
import Student from '../pages/Student'
const AppRoutes = () => {
  return (
    <>
    <NavBar/>
    <Routes>
     
      
      <Route path="" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/student" element={<Student/>}/>

      </Routes>
    </>
  )
}

export default AppRoutes