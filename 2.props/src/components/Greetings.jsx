import React from "react";

const Greetings = ({ name, id }) => {
  return (
    <div>
      <h2>Hello {name}</h2>
      <h2>Your Id: {id}</h2>
    </div>
  );
};

export default Greetings;
