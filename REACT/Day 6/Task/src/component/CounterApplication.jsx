import React,{useState} from 'react'

const CounterApplication = () => {
const [app,setApp]=useState(0)
  return (
    <div>
        <h1>Counter</h1>
        <h2>{app}</h2>


        <button onClick={()=>setApp(prev=>prev+1)}>Increment</button>





        <button onClick={()=>setApp(prev=>prev-1)}>Decrement</button>
       

          


        <button onClick={()=>setApp(0)}>Refresh</button>
        
       









    </div>
  )
}

export default CounterApplication