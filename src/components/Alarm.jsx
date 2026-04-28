import React, { useState, useEffect, useRef } from "react";


const Alarm = () => {
  // Alarm states
  const [hour, setHour] = useState("12");
  const [minute, setMinute] = useState("00");
  const [period, setPeriod] = useState("AM");
  const [alarmSet, setAlarmSet] = useState(false);

  // Default alarm sound
  const [alarmSound, setAlarmSound] = useState("/alarm.mp3");

  // Audio reference
  const audioRef = useRef(new Audio("/alarm.mp3"));

  // Set alarm
  const handleSetAlarm = () => {
    setAlarmSet(true);
    alert(`Alarm set for ${hour}:${minute} ${period}`);
  };

  // Stop alarm
  const handleStopAlarm = () => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setAlarmSet(false);
  };

  // Manual audio file select
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setAlarmSound(fileURL);
      audioRef.current = new Audio(fileURL);
    }
  };

  // Check time every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      let currentHour = now.getHours();
      let currentMinute = now.getMinutes();
      let currentPeriod = currentHour >= 12 ? "PM" : "AM";

      currentHour = currentHour % 12 || 12;

      currentHour = String(currentHour).padStart(2, "0");
      currentMinute = String(currentMinute).padStart(2, "0");

      if (
        alarmSet &&
        currentHour === hour &&
        currentMinute === minute &&
        currentPeriod === period
      ) {
        audioRef.current.play();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [hour, minute, period, alarmSet]);

  return (
    <div className="alarm-container">
      <div className="alarm-card">
        <h2>Alarm Clock</h2>

        <div className="time-select">
          {/* Hour */}
          <select onChange={(e) => setHour(e.target.value)}>
            {[...Array(12)].map((_, i) => (
              <option key={i}>
                {String(i + 1).padStart(2, "0")}
              </option>
            ))}
          </select>

          {/* Minute */}
          <select onChange={(e) => setMinute(e.target.value)}>
            {[...Array(60)].map((_, i) => (
              <option key={i}>
                {String(i).padStart(2, "0")}
              </option>
            ))}
          </select>

          {/* AM PM */}
          <select onChange={(e) => setPeriod(e.target.value)}>
            <option>AM</option>
            <option>PM</option>
          </select>
        </div>

        {/* Default music selection */}
        <div className="music-section">
          <label>Default Alarm Sound</label>
          <select
            onChange={(e) => {
              setAlarmSound(e.target.value);
              audioRef.current = new Audio(e.target.value);
            }}
          >
            <option value="/alarm.mp3">Default Tone</option>
            <option value="/bell.mp3">Bell Tone</option>
            <option value="/ring.mp3">Ring Tone</option>
          </select>
        </div>

        {/* Manual upload */}
        <div className="music-upload">
          <label>Select Custom Music</label>
          <input type="file" accept="audio/*" onChange={handleFileChange} />
        </div>

        {/* Buttons */}
        <div className="alarm-buttons">
          <button onClick={handleSetAlarm}>Set Alarm</button>
          <button onClick={handleStopAlarm}>Stop Alarm</button>
        </div>
      </div>
    </div>
  );
};

export default Alarm;