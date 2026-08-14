import React from "react";

function Bulb({ isOn, brightness, color }) {
  return (
    <div
      style={{
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        margin: "20px auto",
        backgroundColor: isOn ? color : "#777",
        opacity: isOn ? brightness / 100 : 0.3,
        boxShadow: isOn ? `0 0 ${brightness}px ${color}` : "none",
        transition: "0.4s"
      }}
    ></div>
  );
}

export default Bulb;