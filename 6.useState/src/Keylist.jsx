import React from "react";

const Keylist = () => {
  const fruits = ["apple", "banana", "mango"];
  return (
    <div>
      {fruits.map((fruit) => {
        return <li key={fruit}>{fruit}</li>;
      })}
    </div>
  );
};

export default Keylist;
