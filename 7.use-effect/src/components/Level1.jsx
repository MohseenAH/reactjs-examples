import React from "react";
import { useEffect } from "react";
const Level1 = () => {
  useEffect(() => {
    console.log("Component Loaded!");
  }, []); // empty array runs only once
  return <h1>Hello!</h1>;
};

export default Level1;
