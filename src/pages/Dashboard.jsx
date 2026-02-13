import { useState, useEffect } from "react";
import api from "../api/axiosConfig";
import "./Dashboard.css";


function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: ""
  });

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();
    await api.post("/tasks", form);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="dashboard-wrapper">
  <div className="dashboard-container">
    <h2>Task Dashboard</h2>

    <form className="task-form" onSubmit={createTask}>
      <input
        placeholder="Enter task title"
        onChange={(e) => setForm({...form, title: e.target.value})}
        required
      />
      <button type="submit">Add</button>
    </form>

    {tasks.map(task => (
      <div key={task.id} className="task-item">
        <span>{task.title}</span>
        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    ))}
  </div>
</div>

  );
}

export default Dashboard;
