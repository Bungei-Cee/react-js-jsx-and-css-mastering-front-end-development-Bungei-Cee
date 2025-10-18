import { useState, useEffect } from "react";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "All") return true;
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
  });

  return (
    <div className="max-w-lg mx-auto mt-8">
      <h2 className="text-xl font-bold mb-4">Task Manager</h2>
      <div className="flex gap-2 mb-4">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a task..."
          className="border p-2 flex-grow rounded"
        />
        <button onClick={addTask} className="bg-blue-600 text-white px-4 rounded">Add</button>
      </div>

      <div className="flex gap-2 mb-4">
        <button onClick={() => setFilter("All")} className="border px-2 py-1 rounded">All</button>
        <button onClick={() => setFilter("Active")} className="border px-2 py-1 rounded">Active</button>
        <button onClick={() => setFilter("Completed")} className="border px-2 py-1 rounded">Completed</button>
      </div>

      <ul>
        {filteredTasks.map((task, index) => (
          <li key={index} className="flex justify-between items-center mb-2 border p-2 rounded">
            <span
              onClick={() => toggleTask(index)}
              className={`${task.completed ? "line-through text-gray-500" : ""} cursor-pointer`}
            >
              {task.text}
            </span>
            <button onClick={() => deleteTask(index)} className="text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
