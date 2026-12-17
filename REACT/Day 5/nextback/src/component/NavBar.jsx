
import React from 'react'
import image from '../assets/images/1.jpg'
import { Link, NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className="bg-pink-300 shadow-lg px-6 md:px-12 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div>
          <img
            src={image}
            alt="Logo"
            className="w-14 h-14 object-cover rounded-full"
          />
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-4 md:gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-semibold transition duration-300 ${
                isActive
                  ? 'text-blue-600'
                  : 'text-gray-700 hover:text-blue-600'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `font-semibold transition duration-300 ${
                isActive
                  ? 'text-blue-600'
                  : 'text-gray-700 hover:text-blue-600'
              }`
            }
          >
            About
          </NavLink>

          <NavLink
            to="/student"
            className={({ isActive }) =>
              `font-semibold transition duration-300 ${
                isActive
                  ? 'text-blue-600'
                  : 'text-gray-700 hover:text-blue-600'
              }`
            }
          >
            Student
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `font-semibold transition duration-300 ${
                isActive
                  ? 'text-blue-600'
                  : 'text-gray-700 hover:text-blue-600'
              }`
            }
          >
            Contact
          </NavLink>

        </div>
      </div>
    </nav>
  )
}

export default NavBar
