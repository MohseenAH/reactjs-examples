import React, { useState } from "react";
import Level2 from "./components/Level2";
import Level1 from "./components/Level1";
import Keylist from "./Keylist";
import Level3 from "./components/Level3";

const App = () => {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);

  return (
    <div>
      {/* <Keylist /> */}
      <h1>{count}</h1>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
      <Level1 />
      <Level2 />
      <Level3 />
    </div>
  );
};

export default App;
