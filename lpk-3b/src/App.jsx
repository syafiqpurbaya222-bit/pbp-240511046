
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("react-tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("react-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  return (
    <main className="app-container">
      <section className="todo-card">
        <h1>My React To-Do List</h1>
        <p className="subtitle">
          Kelola kegiatanmu dengan lebih produktif.
        </p>

        <TodoForm onAdd={addTask} />

        <TodoStats tasks={tasks} />

        <TodoList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />

        <p className="footer-text">
          Stay productive, one task at a time.
        </p>
      </section>
    </main>
  );
}

export default App;
