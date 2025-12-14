import { useEffect, useState } from "react";
import axios from "axios";

export default function TaskPanel() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState("");

  const API_URL = "http://localhost:5000/api/tasks";

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data.sort((a, b) => a.order - b.order));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add a new task
  const addTask = async () => {
    if (!newTask) return;
    try {
      const res = await axios.post(API_URL, { text: newTask });
      setTasks([...tasks, res.data]);
      setNewTask("");
    } catch (err) {
      console.error(err);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Start editing
  const startEditing = (task) => {
    setEditingTaskId(task._id);
    setEditingTaskText(task.text);
  };

  // Save edited task
  const saveTask = async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, { text: editingTaskText });
      setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
      setEditingTaskId(null);
      setEditingTaskText("");
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle status Pending ↔ Done
  const toggleStatus = async (id) => {
    try {
      const task = tasks.find((t) => t._id === id);
      const newStatus = task.status === "Pending" ? "Done" : "Pending";
      const res = await axios.put(`${API_URL}/${id}`, { status: newStatus });
      setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error(err);
    }
  };

return (
  <div className="task-panel p-6 bg-gray-900 rounded-xl border border-gray-700 mt-6">
    <h2 className="text-2xl font-bold text-cyan-300 mb-4">Tasks</h2>

    <div className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="New task..."
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        className="flex-1 p-2 rounded bg-gray-800 border border-gray-600"
      />
      <button onClick={addTask} className="p-2 bg-cyan-500 rounded">
        Add
      </button>
    </div>

    <div className="grid">
      <div className="card">
        <div className="kpi">375</div>
        <div className="kpi-label">Devices Online</div>
      </div>

      <div className="card">
        <div className="kpi">24</div>
        <div className="kpi-label">Offline Devices</div>
      </div>

      <div className="card">
        <div className="kpi severity-high">12</div>
        <div className="kpi-label">Alerts</div>
      </div>
    </div>
  </div>
)};

