import React, { useState } from "react";

function Timer({ isOn, setTimer }) {
  const [seconds, setSeconds] = useState("");

 const startTimer = () => {
  if (!isOn) {
    alert("Please turn ON the bulb first.");
    return;
  }

  if (Number(seconds) > 0) {
    setTimer(Number(seconds));
  }
};

  return (
    <div>
     <h3>Auto OFF Timer (Seconds)</h3>

      <input
        type="number"
        placeholder="Enter time in seconds"
        value={seconds}
        onChange={(e) => setSeconds(e.target.value)}
      />

      <button onClick={startTimer}>
        Start Timer
      </button>
    </div>
  );
}

export default Timer;