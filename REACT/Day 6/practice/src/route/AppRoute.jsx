import React from 'react'
import Home from './Pages/Home'
import About from './Pages/About'
import Student from './Pages/Student'
import Contact from './Pages/Contact'
import {Routes,Route} from 'react-router-dom'

const AppRoute = () => {
  return (
    <div>
    <Routes>
        <Route  path=""           element={<Home/>}/>
        <Route  path="/about"           element={<About/>}/>
        <Route  path="/stutent"           element={<Student/>}/>
        <Route  path="/contact"           element={<Contact/>}/>
        </Routes>
       









    </div>
  )
}

export default AppRoute