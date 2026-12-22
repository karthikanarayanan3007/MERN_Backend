
import React, { useState } from 'react'

const Task3 = () => {

  const [products, setProducts] = useState([
    "Milk", "Rice", "Bread"
  ])

  const handleClick = () => {
    setProducts([...products, "Sugar", "Oil"])
  }

  const handleUpdate = () => {
    setProducts(products.map((e, i) => {
      return i == 1 ? "Wheat" : e
    }))
  }

  const handleDelete = () => {
    setProducts(products.filter((e, i) => {
      return i != 0
    }))
  }

  const handleSort = () => {
    setProducts([...products].sort())
  }

  const handleClear = () => {
    setProducts([])
  }

  return (
    <>
    <h1>Task3</h1>
      <p>{products.join(", ")}</p>

      <button onClick={handleClick}>Add</button>
      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete</button>
      <button onClick={handleSort}>Sort</button>
      <button onClick={handleClear}>Clear</button>
    </>
  )
}

export default Task3
