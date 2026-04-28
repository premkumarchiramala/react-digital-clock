import { useState, useEffect } from "react";

const Clock = () => {
  // Current time state
  const [time, setTime] = useState(new Date());

  // Update every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  // Hand rotations
  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6;
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;

  // Clock numbers
  const numbers = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="clock-container">
      <div className="clock-wrapper">

        <div className="clock">
          {/* Numbers */}
          {numbers.map((num) => {
            const angle = num * 30;

            return (
              <div
                key={num}
                className="number"
                style={{
                  transform: `rotate(${angle}deg) translateY(-120px) rotate(-${angle}deg)`
                }}
              >
                {num}
              </div>
            );
          })}

          {/* Clock Hands */}
          <div
            className="hand hour"
            style={{ transform: `rotate(${hourDeg}deg)` }}
          ></div>

          <div
            className="hand minute"
            style={{ transform: `rotate(${minuteDeg}deg)` }}
          ></div>

          <div
            className="hand second"
            style={{ transform: `rotate(${secondDeg}deg)` }}
          ></div>

          {/* Center dot */}
          <div className="center-dot"></div>
        </div>

        {/* Digital time */}
        <h2 className="digital-time">
          {time.toLocaleTimeString()}
        </h2>

      </div>
    </div>
  );
};

export default Clock;