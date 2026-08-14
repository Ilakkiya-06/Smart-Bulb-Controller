import React, { useState, useEffect } from "react";
import Bulb from "./components/Bulb";
import Controls from "./components/Controls";
import BrightnessSlider from "./components/BrightnessSlider";
import ColorSelector from "./components/ColorSelector";
import PowerDisplay from "./components/PowerDisplay";
import Timer from "./components/Timer";
import ThemeSwitcher from "./components/ThemeSwitcher";
import "./App.css";

function App() {
  const [isOn, setIsOn] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [color, setColor] = useState("yellow");
  const [theme, setTheme] = useState("light");
  const [usage,setUsage] = useState(0);
  const [timer, setTimer] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
 useEffect(() => {
  if (!isOn || timer <= 0) return;

  setTimeLeft(timer);

  const interval = setInterval(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        clearInterval(interval);
        setIsOn(false);
        setTimer(0);
        return 0;
      }
      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(interval);
}, [timer, isOn]);

 const toggleBulb = () => {
  if (!isOn) {
    setUsage((prev) => prev + 1);
  }
  setIsOn(!isOn);
};

  const power = isOn ? (brightness * 0.1).toFixed(1) : 0;

  return (
    <div className={`app ${theme}`}>
      <h1 className="title">Smart Bulb Controller</h1>

      <div className="main-container">

        <div className="left-panel">

          <Bulb
            isOn={isOn}
            brightness={brightness}
            color={color}
          />

          <Controls
            isOn={isOn}
            toggleBulb={toggleBulb}
          />

          <BrightnessSlider
            isOn={isOn}
            brightness={brightness}
            setBrightness={setBrightness}
          />

          <ColorSelector
            isOn={isOn}
            color={color}
            setColor={setColor}
          />

        </div>

        <div className="right-panel">

          <PowerDisplay power={power} />

          <Timer
            isOn={isOn}
            setTimer={setTimer}
          />
          {timeLeft > 0 && (
  <h3>⏳ Timer Remaining: {timeLeft} sec</h3>
)}

          <div className="info-box">
            <h3>Usage Counter</h3>
            <p>{usage}</p>
          </div>

          <ThemeSwitcher
            theme={theme}
            setTheme={setTheme}
          />

        </div>

      </div>
    </div>
  );
}

export default App;