import React from 'react'

const one = () => {
const [store,setStore]=useState({username:"",userage:"",useremail:""})
const handleChange=()=>{
    const copy={...store,[e.target.name]:e.target.value}
    setStor(copy)
}
  return (
    <>

    <form onSubmit={handlesubmit}>
        <input type="text" name='username' onChange={handleChange} value={store.username} placeholder='Enter Ur Name' />
        <input type="text" name='userage' onChange={handleChange} value={store.userage} placeholder='Enter Ur Age' />
        <input type="text" name='useremail' onChange={handleChange} value={store.useremail} placeholder='Enter Ur Email Id' />
        <input type="text" value={Adding} />
    </form>
    
    
    
    
    </>
  )
}

export default one