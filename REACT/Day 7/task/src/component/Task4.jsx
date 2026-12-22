
import React, { useState } from 'react'

const Task4 = () => {

  const [students, setStudents] = useState([
    { id: 1, name: "Bala", marks: 80 },
    { id: 2, name: "Arun", marks: 65 },
    { id: 3, name: "Priya", marks: 90 }
  ])

  const handleClick = () => {
    setStudents([...students, {
      id: 4,
      name: "Kumar",
      marks: 75
    }])
  }

  const handleUpdate = () => {
    setStudents(students.map((e) => {
      return e.id == 2
        ? { ...e, name: "Ravi", marks: 85 }
        : e
    }))
  }

  const handleDelete = () => {
    setStudents(students.filter((e) => {
      return e.id != 1
    }))
  }

  const handleIncrease = () => {
    setStudents(students.map((e) => {
      return {
        ...e,
        marks: Math.min(e.marks + 5, 100)
      }
    }))
  }

  const above75 = students.filter((e) => {
    return e.marks > 75
  })

  return (
    <>
    <h1>Task4</h1>
      {students.map((e) => (
        <p key={e.id}>
          {e.id} - {e.name} - {e.marks}
        </p>
      ))}

      <p>Total Students: {students.length}</p>

      <button onClick={handleClick}>Add</button>
      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete</button>
      <button onClick={handleIncrease}>Increase Marks</button>

      <h3>Above 75 Marks</h3>

      {above75.map((e) => (
        <p key={e.id}>{e.name} - {e.marks}</p>
      ))}
    </>
  )
}

export default Task4
