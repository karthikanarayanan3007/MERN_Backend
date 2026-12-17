
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Student = () => {

  const navigate = useNavigate()

  const handleclick = () => {
    navigate("/contact")
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-green-100 to-teal-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

        <h1 className="text-4xl font-bold text-black mb-4">
          Student Page
        </h1>

        {/* <p className="text-gray-500 mb-8">
          Welcome to Student Dashboard!
        </p> */}

        <button
          onClick={handleclick}
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:bg-green-700 hover:scale-105 transition duration-300"
        >
          Move To Next Page →
        </button>

      </div>

    </div>
  )
}

export default Student
