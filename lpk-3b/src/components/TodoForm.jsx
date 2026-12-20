import React from "react";

function TodoForm({ onAdd }) {
    const [task, setTask] = React.useState("");
  
    const handleSubmit = (e) => {
      e.preventDefault();
  
      if (task.trim() === "") return;
  
      onAdd(task);
      setTask("");
    };
  
    return (
      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Masukkan tugas baru..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Tambah</button>
      </form>
    );
  }
  
  export default TodoForm;
  