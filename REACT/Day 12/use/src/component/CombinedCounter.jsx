import { useState, useEffect } from "react";
const CombinedCounter=()=> {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  useEffect(() => {
    console.log("Count value:", count);
  }, [count]);

  useEffect(() => {
    const timerId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return (
    <div>
      <p>Count{count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
}
export default CombinedCounter;
