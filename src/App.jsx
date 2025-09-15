import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddTaskPage from "./pages/AddTaskPage";
import ListTaskPage from "./pages/ListTaskPage";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <Router>
      <div className="p-5">
        <nav className="mb-4">
          <Link to="/add" className="mr-4">Add Task</Link>
          <Link to="/list">View Tasks</Link>
        </nav>

        <Routes>
          <Route path="/add" element={<AddTaskPage setTasks={setTasks} />} />
          <Route path="/list" element={<ListTaskPage tasks={tasks} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;