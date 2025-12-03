import React from "react";
import { useContext } from "react";
import { Counter } from "../App";
const Level1 = () => {
  const { count, setCount } = useContext(Counter);
  return (
    <div>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
};

export default Level1;
