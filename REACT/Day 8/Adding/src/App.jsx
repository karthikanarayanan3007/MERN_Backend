import React,{useState } from 'react'

const App = () => {
const [store,setStore]=useState("")
const [insert,setInsert]=useState([])


const handleChange=(e)=>{
  setStore(e.target.value)

}
const handleClick=()=>{
  setInsert([...insert,store])
}
  return (
    <>
    <div>
      
<input type="text"onChange={handleChange} />
<button onClick={handleClick}>Addbutton</button>
<div>{insert.map((e,i)=>(
  <div key={i}>{e}</div>
))}
</div>
    </div>
    </>
  )
}

export default App