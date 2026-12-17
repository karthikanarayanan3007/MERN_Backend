
import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {

  const navigate = useNavigate()

  const handleclick = () => {
    navigate("/Student")
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-100 to-purple-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          About Page
        </h1>

        <div className="flex flex-col sm:flex-row gap-5">

          {/* Next Page Button */}
          <button
            onClick={handleclick}
            className="bg-blue-600 text-white px-7 py-3 rounded-xl font-semibold shadow-md hover:bg-blue-700 hover:scale-105 transition duration-300"
          >
            Move To Next Page →
          </button>

          {/* Back Page Button */}
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-700 text-white px-7 py-3 rounded-xl font-semibold shadow-md hover:bg-gray-900 hover:scale-105 transition duration-300"
          >
            ← Move To Back Page
          </button>

        </div>

      </div>

    </div>
  )
}

export default About
