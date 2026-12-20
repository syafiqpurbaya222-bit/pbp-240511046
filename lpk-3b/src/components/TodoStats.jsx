
function TodoStats({ tasks }) {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const remaining = total - completed;
  
    return (
      <div className="todo-stats">
        <div>
          <strong>{total}</strong>
          <span>Total Tugas</span>
        </div>
  
        <div>
          <strong>{completed}</strong>
          <span>Selesai</span>
        </div>
  
        <div>
          <strong>{remaining}</strong>
          <span>Belum Selesai</span>
        </div>
      </div>
    );
  }
  
  export default TodoStats;
  