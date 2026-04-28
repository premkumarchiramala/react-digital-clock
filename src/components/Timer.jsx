import React, { useState, useEffect, useRef } from "react";


const Timer = () => {
  // Timer input states
  const [hours, setHours] = useState("00");
  const [minutes, setMinutes] = useState("00");
  const [seconds, setSeconds] = useState("00");

  // Total seconds
  const [timeLeft, setTimeLeft] = useState(0);

  // Timer running state
  const [isRunning, setIsRunning] = useState(false);

  // Timer sound
  const audioRef = useRef(new Audio("/alarm.mp3"));

  // Start timer
  const startTimer = () => {
    const totalTime =
      Number(hours) * 3600 +
      Number(minutes) * 60 +
      Number(seconds);

    if (totalTime > 0) {
      setTimeLeft(totalTime);
      setIsRunning(true);
    }
  };

  // Pause timer
  const pauseTimer = () => {
    setIsRunning(false);
  };

  // Reset timer
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(0);
    audioRef.current.pause();
    audioRef.current.currentTime = 0;

    setHours("00");
    setMinutes("00");
    setSeconds("00");
  };

  // Countdown logic
  useEffect(() => {
    let interval;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    // Timer finished
    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      audioRef.current.play();
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  // Format display
  const displayHours = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const displayMinutes = String(
    Math.floor((timeLeft % 3600) / 60)
  ).padStart(2, "0");
  const displaySeconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="timer-container">
      <div className="timer-card">
        <h2>Timer</h2>

        {/* Timer Inputs */}
        <div className="timer-inputs">
          <input
            type="number"
            min="0"
            max="23"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />

          <input
            type="number"
            min="0"
            max="59"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />

          <input
            type="number"
            min="0"
            max="59"
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
          />
        </div>

        {/* Timer Display */}
        <div className="timer-display">
          {displayHours}:{displayMinutes}:{displaySeconds}
        </div>

        {/* Buttons */}
        <div className="timer-buttons">
          <button onClick={startTimer}>Start</button>
          <button onClick={pauseTimer}>Pause</button>
          <button onClick={resetTimer}>Reset</button>
        </div>
      </div>
    </div>
  );
};

export default Timer;