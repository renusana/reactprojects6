// Day 6 Miniprojects

import React from "react";
import Counter from "./components/Counter.jsx";
import NameDisplay from "./components/NameDisplay.jsx";
import TaskList from "./components/TaskList.jsx";
import LightToggle from "./components/LightToggle.jsx";

function App() {
  return (
    <div>
      <Counter />
      <NameDisplay />
      <TaskList />
      <LightToggle />
    </div>
  );
}

export default App;