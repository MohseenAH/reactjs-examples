import React from "react";
import Weather from "./components/Weather";
import Userlog from "./components/Userlog";
import Greeting from "./components/Greetings";
import Visible from "./components/Visible";
const App = () => {
  return (
    <div>
      <h1>This is the App Content</h1>
      <Weather />
      <Userlog loggedIn={true} IsAdmin={false} />
      <Greeting timeofDay="morning" />
      <Visible />
    </div>
  );
};

export default App;
