import React, { useState } from "react";

const Level1 = () => {
  const [show, setShow] = useState(true);

  return (
    <div style={{ padding: "15px", margin: "15px" }}>
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <p>Hello World!</p>}
    </div>
  );
};

export default Level1;
