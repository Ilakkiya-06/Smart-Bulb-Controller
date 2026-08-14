import React from "react";

function Controls({ isOn, toggleBulb }) {
  return (
    <button onClick={toggleBulb}>
      {isOn ? "Turn OFF" : "Turn ON"}
    </button>
  );
}

export default Controls;