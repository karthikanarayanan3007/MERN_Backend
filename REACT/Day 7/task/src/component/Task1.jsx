import React from 'react'
import {useState} from 'react'

const Task1 = () => {
const [fruits, setFruits] = useState([
  "Apple", "Mango", "Banana"
]);
const handleClick=()=>{
  setFruits.copy
  setFruits([...fruits,"grapes"])
  setFruits(copy)

}
const handleUpdate=()=>{
  setFruits(fruits.map((e,i)=>{return i==2?"orange":e}
))}
const handleDelete=()=>{
  setFruits(fruits.filter((e,i)=>{return i!=0}))

}

  return (
    <>
    <div>
        <h1>Task1</h1>
      <p>{fruits}</p>
      <button onClick={handleClick}>Addingbtn</button>
      <button onClick={handleUpdate}>Updatebtn</button>
      <button onClick={handleDelete}>Deletebtn</button>
    </div>
    </>
  )
}

export default Task1