import React, { useState } from "react";

function Task() {

  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    userAge: ""
  });

  const [arr, setArr] = useState([]);

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });
  };

  const handleClick = (e) => {
    e.preventDefault();

    const obj = {
      id: Date.now(),
      userName: userData.userName,
      userEmail: userData.userEmail,
      userAge: userData.userAge
    };

    setArr((prev) => [...prev, obj]);

    setUserData({
      userName: "",
      userEmail: "",
      userAge: ""
    });

    alert("Task Added Successfully!");
  };

  return (
    <div>
      <h2>User Details</h2>

      <form onSubmit={handleClick}>

        <input
          type="text"
          name="userName"
          value={userData.userName}
          onChange={handleChange}
          placeholder="Enter Name"
        />

        <br /><br />

        <input
          type="email"
          name="userEmail"
          value={userData.userEmail}
          onChange={handleChange}
          placeholder="Enter Email"
        />

        <br /><br />

        <input
          type="number"
          name="userAge"
          value={userData.userAge}
          onChange={handleChange}
          placeholder="Enter Age"
        />

        <br /><br />

        <button type="submit">Add Task</button>

      </form>

      <h2>User List</h2>

      {arr.map((item) => (
        <div key={item.id}>
          <p>ID: {item.id}</p>
          <p>Name: {item.userName}</p>
          <p>Email: {item.userEmail}</p>
          <p>Age: {item.userAge}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default Task;