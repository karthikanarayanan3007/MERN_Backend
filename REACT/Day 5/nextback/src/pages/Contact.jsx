
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {

  const navigate = useNavigate()

  const handleclick = () => {
    navigate("/Home")
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-purple-100 to-blue-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Contact Page
        </h1>

        <button
          onClick={handleclick}
          className="bg-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:bg-purple-700 hover:scale-105 transition duration-300"
        >
          ← Move To Home Page
        </button>

      </div>

    </div>
  )
}

export default Contact
