import React from "react";
// import Level1 from "./components/Level1";
// import Level3 from "./components/Level3";
import Level4 from "./contextapi/Level4";
import { createContext } from "react";

export const Data = createContext();
export const Age = createContext();

const App = () => {
  const name = "Mohsin";
  const age = 22;
  return (
    <div>
      <Data.Provider value={name}>
        <Age.Provider value={age}>
          <Level4 />
        </Age.Provider>
      </Data.Provider>
      {/* <Level1 name={name} />
      <Level3 /> */}
    </div>
  );
};

export default App;
