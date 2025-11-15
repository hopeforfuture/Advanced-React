import React from "react";
import { useState } from "react";

function TaskApp() {
  const [name, setName] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = (e) => {
    e.preventDefault();
    if (!name) {
      return;
    }
    const fakeId = Date.now();
    const taskObj = { id: fakeId, name };
    setTasks([...tasks, taskObj]);
  };

  return (
    <div>
      <form onSubmit={addTask}>
        <input
          type="text"
          id="name"
          required
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <button type="submit">Add</button>
      </form>
      {tasks.map((task) => {
        return <h2 key={task.id}>{task.name}</h2>;
      })}
      ;
    </div>
  );
}

export default TaskApp;
