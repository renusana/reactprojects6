// Miniprojects 4:

import React, { useState } from "react";

function LightToggle() {
  const [isLightOn, setIsLightOn] = useState(false); // Light is OFF initially

  const handleToggle = () => {
    setIsLightOn(!isLightOn); // Toggle the state
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Light Toggle</h1>

      <h2>{isLightOn ? "Light ON 🔦" : "Light OFF 📴"}</h2>

      <button onClick={handleToggle} style={{ padding: "8px 15px" }}>
        Toggle Light
      </button>
    </div>
  );
}

export default LightToggle;
