import React, { createContext, useState } from "react";
import Level1 from "./components/Level1";
export const Counter = createContext();
const App = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Counter.Provider value={{ count, setCount }}>
        <Level1 />
      </Counter.Provider>
    </div>
  );
};

export default App;
