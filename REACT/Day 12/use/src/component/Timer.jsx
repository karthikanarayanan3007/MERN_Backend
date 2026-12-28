import { useState, useEffect } from "react";

const Timer=()=> {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
  
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerId); 
    };
  }, []); 

  return <h1>{count}</h1>;
}

export default Timer;