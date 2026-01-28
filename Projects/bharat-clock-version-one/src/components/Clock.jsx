function Clock() {
  let currentTime = new Date().toLocaleTimeString("en-GB");

  return <p classNameNameName="lead">the current time is {currentTime}</p>;
}

export default Clock;
