// Miniprojects 3:

import React, { useState } from "react";

function TaskList() {
  const [task, setTask] = useState("");     // Stores current input
  const [tasks, setTasks] = useState([]);   // Stores all tasks

  const handleAddTask = () => {
    if (task.trim() === "") return; 
    setTasks([...tasks, task]);     // Add task to array
    setTask("");                    // Clear input after adding
  };

  const handleRemoveLast = () => {
    setTasks(tasks.slice(0, -1));   // Remove last item
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Task List</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{ padding: "8px", fontSize: "16px" }}
      />

      <button onClick={handleAddTask} style={{ marginLeft: "10px", backgroundColor: "orange", color: "white" }}>
        Add Task
      </button>

      <button
        onClick={handleRemoveLast}
        style={{ marginLeft: "10px", backgroundColor: "red", color: "white" }}
        disabled={tasks.length === 0}
      >
        Remove Last Task
      </button>

      <ul style={{ marginTop: "20px", listStyle: "none" }}>
        {tasks.map((t, index) => (
          <li key={index} style={{ fontSize: "18px", margin: "5px 0" }}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
