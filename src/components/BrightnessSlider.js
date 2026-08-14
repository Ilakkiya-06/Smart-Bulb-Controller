import React from "react";

function BrightnessSlider({
  isOn,
  brightness,
  setBrightness,
}) {
  return (
    <div>
      <h3>Brightness : {brightness}%</h3>

      <input
        type="range"
        min="0"
        max="100"
        value={brightness}
        disabled={!isOn}
        onChange={(e) => setBrightness(Number(e.target.value))}
      />
    </div>
  );
}

export default BrightnessSlider;