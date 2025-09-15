import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTaskPage({ setTasks }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const navigate = useNavigate();

  const handleAddTask = () => {
    if (!title.trim() || !desc.trim()) {
      alert("Please fill in both fields");
      return;
    }

    setTasks(prev => [
      ...prev,
      { id: Date.now(), title: title, description: desc }
    ]);

    setTitle("");
    setDesc("");
    navigate("/list"); // redirect to list page
  };

  return (
    <div>
      <h2>Add Task</h2>
      <div>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </div>
      <div>
        <textarea
          placeholder="Task Description"
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />
      </div>
      <button onClick={handleAddTask}>Add Task</button>
    </div>
  );
}

export default AddTaskPage;