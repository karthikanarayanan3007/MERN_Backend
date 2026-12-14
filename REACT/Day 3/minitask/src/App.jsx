import React from "react";
import Card from './Components/Card.jsx'
import ActionButton from './Pages/ActionButoon.jsx'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Student Details">
          <p>Name: Karthika</p>
          <p>Course: Full Stack Development</p>
        </Card>

        <Card title="Class Timing">
          <p>12 PM to 2 PM</p>
        </Card>
      </div>

      <div className="mt-6 flex gap-4">
        <ActionButton variant="primary">
          Save
        </ActionButton>

        <ActionButton variant="danger">
          Delete
        </ActionButton>
      </div>
    </div>
  );
};

export default App;