import React from "react";

function ColorSelector({
  isOn,
  color,
  setColor,
}) {
  return (
    <div>
      <h3>Choose Color</h3>

      <select
        value={color}
        disabled={!isOn}
        onChange={(e) =>
          setColor(e.target.value)
        }
      >
        <option value="yellow">Yellow</option>
        <option value="white">White</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="red">Red</option>
      </select>
    </div>
  );
}

export default ColorSelector;