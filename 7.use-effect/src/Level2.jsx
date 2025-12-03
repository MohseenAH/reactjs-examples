import { useState, useEffect } from "react";

export default function LevelTwo() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]); // runs ONLY when "count" changes

  return (
    <div>
      <h1>Level 2: Count = {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
