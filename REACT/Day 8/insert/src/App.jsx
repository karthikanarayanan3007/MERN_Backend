import React,{usestate} from 'react'

const App = () => {
const [store,setStore]=usestate("")
const [insert,setInsert]=usestare([])


const handleChange(e)={
  setinsert(store)

}
  return (
    <>
    <div>
      <p>{store}</p>
<input type="text"onChange={handleChange} />
<button onClick={handleClick}>Addbutton</button>
    </div>
    </>
  )
}

export default App