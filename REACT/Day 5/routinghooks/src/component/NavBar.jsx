import React from 'react'
import image from '../assets/images/1.jpg'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
   <>
  
  <header>
    <div>

        
        <div>
            <img src={image} alt="" />
        </div>
        <div>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/student">Student</Link>

        </div>
    </div>
  </header>

 
   </>
  )
}

export default NavBar