import React, { useState } from "react";

const Level3 = () => {
  const [user, setUser] = useState({
    name: "Mohsin",
    age: 22,
  });

  const increaseAge = () => {
    setUser({
      ...user,
      age: user.age + 1,
    });
  };

  const decreaseAge = () => {
    setUser({
      ...user,
      age: user.age - 1,
    });
  };

  return (
    <div>
      <p>
        {user.name} is {user.age} years old
      </p>
      <button onClick={increaseAge}>Increase Age</button>
      <button onClick={decreaseAge}>Decrease Age</button>
    </div>
  );
};

export default Level3;
