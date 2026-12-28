import { useState } from "react";

const Task1=()=> {
  const [userData, setUserData] = useState({userName: "",userEmail: "",userPassword: "",});

  const handleChange=(e)=> {
    const { name, value } = e.target;

    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  return (
    <form>
      <input type="text" name="userName"value={userData.userName} onChange={handleChange} placeholder="Name"
      />

      <input type="email"  name="userEmail" value={userData.userEmail} onChange={handleChange}placeholder="Email"
      />

      <input type="password" name="userPassword"value={userData.userPassword} onChange={handleChange} placeholder="Password"
      />
    </form>
  );
}

export default Task1;