import { useState, useEffect } from "react";

const CounterNoDeps=()=> {
  const [count, setCount] = useState(0);

 
  useEffect(() => {
    console.log("Count value:", count);
  });

  return (
    <div>
      <p>Count{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default CounterNoDeps;