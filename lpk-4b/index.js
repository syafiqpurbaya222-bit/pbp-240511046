
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Data sementara
let tasks = [
  { id: 1, title: "Belajar Express.js", completed: false },
  { id: 2, title: "Membuat REST API", completed: true }
];

// Route utama
app.get("/", (req, res) => {
  res.send("REST API To-Do List berhasil berjalan!");
});

// GET: Menampilkan semua tugas
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// GET: Menampilkan satu tugas
app.get("/api/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Tugas tidak ditemukan" });
  }

  res.json(task);
});

// POST: Menambahkan tugas
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ message: "Judul tugas wajib diisi" });
  }

  const newTask = {
    id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    title: title.trim(),
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT: Mengubah tugas
app.put("/api/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Tugas tidak ditemukan" });
  }

  const { title, completed } = req.body;

  if (title !== undefined) task.title = title;
  if (completed !== undefined) task.completed = completed;

  res.json(task);
});

// DELETE: Menghapus tugas
app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = tasks.some(t => t.id === id);

  if (!exists) {
    return res.status(404).json({ message: "Tugas tidak ditemukan" });
  }

  tasks = tasks.filter(t => t.id !== id);
  res.json({ message: "Tugas berhasil dihapus" });
});

// Menjalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
