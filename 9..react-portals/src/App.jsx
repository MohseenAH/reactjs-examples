import React, { useState } from "react";
import Level1 from "./Level1";
import Level2 from "./Level2";

const App = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Main content</h2>
      <Level1 />
      <button
        onClick={() => {
          setShow(!show);
        }}
      >
        Toggle Portal Message
      </button>
      {show && <Level2 message="Hello from the portal!" />}
    </div>
  );
};

export default App;
