import React from "react";

function PowerDisplay({ power }) {
  return (
    <div>
      <h3>Power Consumption</h3>
      <p>{power} Watts</p>
    </div>
  );
}

export default PowerDisplay;