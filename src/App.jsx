import {  BrowserRouter,Routes, Route, Link } from "react-router-dom";

import "./App.css";
import ClockPage from "./pages/ClockPage";
import AlarmPage from "./pages/AlarmPage";
import TimerPage from "./pages/TimerPages";
import StopwatchPage from "./pages/StopwatchPage";

function App() {
  return (
    <BrowserRouter>
      <div className="navbar">
        <Link to="/">Clock</Link>
        <Link to="/alarm">Alarm</Link>
        <Link to="/timer">Timer</Link>
        <Link to="/stopwatch">Stopwatch</Link>
      </div>

      <Routes>
        <Route path="/" element={<ClockPage />} />
        <Route path="/alarm" element={<AlarmPage />} />
        <Route path="/timer" element={<TimerPage />} />
        <Route path="/stopwatch" element={<StopwatchPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;