
function TodoItem({ task, onToggle, onDelete }) {
    return (
      <li className={`todo-item ${task.completed ? "completed" : ""}`}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
  
        <span>{task.text}</span>
  
        <button onClick={() => onDelete(task.id)}>
          Hapus
        </button>
      </li>
    );
  }
  
  export default TodoItem;
  