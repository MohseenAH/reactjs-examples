const Greeting = (props) => {
  return props.timeofDay === "morning" ? (
    <div>Good morning!</div>
  ) : (
    <div>Good AfterNoon!</div>
  );
};

export default Greeting;
