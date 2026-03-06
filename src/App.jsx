import { useState } from "react";
import React from "react";
function App() {
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    priority: "Medium",
    status: "Pending",
  });
  const [editingId, setEditingId] = useState(null);

  
React.useEffect(() => {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    setTasks(JSON.parse(storedTasks));
  }
}, []);


React.useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]); 


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingId) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId ? { ...task, ...formData } : task
        )
      );
      setEditingId(null);
    } else {
      setTasks((prev) => [...prev, { id: Date.now(), ...formData }]);
    }

    setFormData({ title: "", priority: "Medium", status: "Pending" });
  };

  const handleDelete = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const handleEdit = (task) => {
    setFormData({ title: task.title, priority: task.priority, status: task.status });
    setEditingId(task.id);
  };

  const handleMarkComplete = (id) =>
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status: "Completed" } : task))
    );

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = statusFilter === "All" || task.status === statusFilter;
    const priorityMatch = priorityFilter === "All" || task.priority === priorityFilter;
    return statusMatch && priorityMatch;
  });

  const priorityColor = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  const statusColor = {
    Pending: "bg-gray-100 text-gray-600",
    "In Progress": "bg-blue-100 text-blue-700",
    Completed: "bg-green-100 text-green-700",
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">📋 Task Manager</h1>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-6 flex flex-col gap-3"
        >
          <input
            type="text"
            name="title"
            placeholder="Enter task title..."
            value={formData.title}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <div className="flex gap-3">
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition"
            >
              {editingId ? "Update" : "Add Task"}
            </button>
          </div>
        </form>

        {/* Filters */}
        <div className="flex gap-3 mb-5">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="All">All Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <span className="ml-auto text-sm text-gray-400 self-center">
            {filteredTasks.length} task{filteredTasks.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Task List */}
        {filteredTasks.length === 0 ? (
          <div className="text-center text-gray-400 py-12 bg-white rounded-xl border border-dashed border-gray-200">
            No matching tasks found.
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {filteredTasks.map((task) => (
              <li
                key={task.id}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-semibold text-gray-800 text-sm">{task.title}</span>
                  <div className="flex gap-2 flex-shrink-0">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${priorityColor[task.priority]}`}>
                      {task.priority}
                    </span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[task.status]}`}>
                      {task.status}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => handleEdit(task)}
                    className="text-xs border border-gray-300 text-gray-600 hover:bg-gray-100 px-3 py-1 rounded-lg transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="text-xs border border-red-200 text-red-500 hover:bg-red-50 px-3 py-1 rounded-lg transition"
                  >
                    Delete
                  </button>
                  {task.status !== "Completed" && (
                    <button
                      onClick={() => handleMarkComplete(task.id)}
                      className="text-xs border border-green-200 text-green-600 hover:bg-green-50 px-3 py-1 rounded-lg transition"
                    >
                      ✓ Mark Complete
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;