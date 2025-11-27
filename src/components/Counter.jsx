// Miniprojects 1:

import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount(count + 1);
  };

  const handleDecrease = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <button onClick={handleIncrease} style={{ backgroundColor: "green", color: "white" }}>Increase</button>
      <button onClick={handleDecrease} style={{ margin: "0 10px", backgroundColor: "red", color: "white" }}>
        Decrease
      </button>
      <button onClick={handleReset} style={{ backgroundColor: "blue", color: "white" }}>Reset</button>
    </div>
  );
}

export default Counter;
