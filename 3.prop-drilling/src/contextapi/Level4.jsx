import React from "react";
import { Age, Data } from "../App";
const Level4 = () => {
  return (
    <>
      <Data.Consumer>
        {(name) => {
          return (
            <Age.Consumer>
              {(age) => (
                <h1>
                  My Name is {name} and I am {age} years old
                </h1>
              )}
            </Age.Consumer>
          );
        }}
      </Data.Consumer>
    </>
  );
};

export default Level4;
