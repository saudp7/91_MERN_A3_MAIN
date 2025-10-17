import { useState, useEffect } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h3>Digital Clock</h3>
      <h4>{time}</h4>
    </div>
  );
}
export default DigitalClock;
