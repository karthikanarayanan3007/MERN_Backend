import React from 'react'
import {useState}from 'react'

const App = () => {
  const[arr,setArr]= useState(["html","css","java"])
  
  const handlearr=()=>{
    const copy=[...arr ,"css","php",".net" ]
    setArr(copy)


const update=()=>{
  setArr((p)=>[...p].map((e,i)=>i==0?"react":e))
   
}
  }
  return (
    <div>
      <h1>{arr.map((e,i)=>(
        <div key={i}>{e}</div>
      )
      )}</h1>
      

      <button onClick={handlearr} >Adding</button>
      <button onClick={update}>Update</button>
    </div>
  )
}

export default App

