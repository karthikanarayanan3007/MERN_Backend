
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate = useNavigate()

  const handleclick = () => {
    navigate("/about")
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          Welcome Home
        </h1>

        <p className="text-gray-500 mb-8">
          Welcome to our website!
        </p>

        <button
          onClick={handleclick}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:bg-blue-700 hover:scale-105 transition duration-300"
        >
          Move To Next Page →
        </button>

      </div>

    </div>
  )
}

export default Home
