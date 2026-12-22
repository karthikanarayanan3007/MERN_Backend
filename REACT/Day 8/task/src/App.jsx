
import React, { useState } from 'react';

const App = () => {

  const [fruits, setFruits] = useState([
    "Apple",
    "Mango",
    "Banana"
  ]);

  const [save, setSave] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setSave(e.target.value);
  };

  const handleAdd = () => {
    if (fruit.trim() !== "") {
      setFruits([...fruits, save]);
      setFruits("");
    }
  };

  const handleDelete = (index) => {
    setFruits(fruits.filter((e, i) => i !== index));
  };

  const handleEdit = (index) => {
    setSave(fruits[index]);
    setEditIndex(index);
  };

  const handleUpdate = () => {
    if (save.trim() !== "") {
      setFruits(fruits.map((e, i) =>
        i === editIndex ? save : e
      ));

      setSave("");
      setEditIndex(null);
    }
  };

  return (
    <div>
      <h2>Fruit Management</h2>

      <input
        type="text"
        value={save}
        onChange={handleChange}
      />

      {editIndex === null ? (
        <button onClick={handleAdd}>Add</button>
      ) : (
        <button onClick={handleUpdate}>Update</button>
      )}

      {fruits.map((e, i) => (
        <div key={i}>
          {e}

          <button onClick={() => handleEdit(i)}>
            Edit
          </button>

          <button onClick={() => handleDelete(i)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default App;
