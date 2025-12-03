import React from "react";
import Level1 from "./components/Level1";
import Greetings from "./components/Greetings";
import Level0 from "./components/Level0";
import Level2 from "./components/Level2";
import Level3 from "./components/Level3";

const App = () => {
  const data = {
    name: "mohsin",
    age: 21,
  };

  function sayHello() {
    alert("Hello from the Parent Component");
  }

  return (
    <div>
      <Level0 Gender="male" cardno={1} />
      <Level1 username="Learner" age={22} />
      <Level2 second={data} />
      <Greetings name="John" id={123} />
      <Level3 onClickfxn={sayHello} />
    </div>
  );
};

export default App;
