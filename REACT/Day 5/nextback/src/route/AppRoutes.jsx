import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from '../pages/Home'
import Student from '../pages/Student'
import About from '../pages/About'
import Contact from '../pages/Contact'
import NavBar from '../component/NavBar'

const AppRoutes = () => {
  return (

   <>
   <NavBar/>
   <Routes>
    <Route   path=""          element={<Home/>}/>
    <Route   path="/about"    element={<About/>}/>
    <Route   path="/student"  element={<Student/>}/>
    <Route   path="/contact"  element={<Contact/>}/>
    
   </Routes>
   </>
  )
}

export default AppRoutes