
import React, { useState } from 'react'




const Task2 = () => {
const [numbers, setNumbers] = useState([ 10, 20, 30, 40, 50 ,60 ,70 ,80 ,90])
 const handleClick = () => {
    setNumbers([...numbers, 100])
  }
const handleUpdate = () => {
setNumbers(numbers.map((e, i) => {
      return i == 2 ? 100 : e
    }))
  }

  const handleIncrease = () => {
    setNumbers(numbers.map((e) => {
      return e + 10
    }))
  }

  const handleDelete = () => {
    setNumbers(numbers.filter((e) => {
      return e % 2 != 0
    }))
  }

  const total = numbers.reduce((a, b) => a + b, 0)

  const handleReset = () => {
    setNumbers([10, 20, 30, 40, 50 ,60 ,70 ,80 ,90])
  }

  return (
    <>
    <h1>Task2</h1>
      <p>{numbers.join(", ")}</p>
      <p>Sum: {total}</p>

      <button onClick={handleClick}>Add</button>
      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleIncrease}>Increase</button>
      <button onClick={handleDelete}>Delete Even</button>
      <button onClick={handleReset}>Reset</button>
    </>
  )
}

export default Task2
