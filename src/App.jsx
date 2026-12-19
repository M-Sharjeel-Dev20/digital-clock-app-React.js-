import { useEffect, useState } from 'react';
import {Eye, EyeOff} from "lucide-react";
import './App.css'

function App() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => {
    clearInterval(timer);
    };
  },[]);
  return (
  <div className="app">

    <div className="clock-card">
      <h1>Digital Clock</h1>
      <p className="subtitle">Your current local time</p>

      <div className="clock-time">
        <span>{String(time.getHours()).padStart(2, "0")}</span>
        <span>:</span>
        <span>{String(time.getMinutes()).padStart(2, "0")}</span>
        <span>:</span>
        <span>{String(time.getSeconds()).padStart(2, "0")}</span>
      </div>

      <div className="clock-date">
        {time.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric"
        })}
      </div>
    </div>

  </div>
);
}

export default App
