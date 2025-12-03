import React, { useEffect, useState } from "react";

const Level2 = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("count change:", count);
  }, [count]); //useEffect watches the "count"
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
};

export default Level2;
