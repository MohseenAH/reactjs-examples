const Weather = () => {
  let temp = 15;

  if (temp < 15) {
    return <div>It's cold outside</div>;
  } else if (temp >= 15) {
    return <div>The weather is nice</div>;
  } else if (temp > 25) {
    return <div>It's hot outside!</div>;
  }
};

export default Weather;
