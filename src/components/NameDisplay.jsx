// Miniprojects 2:

import React, { useState } from "react";

function NameDisplay() {
  const [name, setName] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Name Display</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "8px", fontSize: "16px" }}
      />

      <h2>Your Name: {name}</h2>
    </div>
  );
}

export default NameDisplay;
