const pool = require("../db");

// GET semua
exports.getTasks = async (req, res) => {
  const result = await pool.query("SELECT * FROM tasks");
  res.json(result.rows);
};

// GET by ID
exports.getTaskById = async (req, res) => {
  const { id } = req.params;

  const result = await pool.query(
    "SELECT * FROM tasks WHERE id=$1",
    [id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Task tidak ditemukan" });
  }

  res.json(result.rows[0]);
};

// POST
exports.createTask = async (req, res) => {
  const { title, description } = req.body;

  // VALIDASI (WAJIB)
  if (!title || title.trim() === "") {
    return res.status(400).json({
      message: "Title tidak boleh kosong",
    });
  }

  const result = await pool.query(
    "INSERT INTO tasks (title, description) VALUES ($1,$2) RETURNING *",
    [title, description]
  );

  res.json(result.rows[0]);
};

exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  // VALIDASI
  if (!title || title.trim() === "") {
    return res.status(400).json({
      message: "Title tidak boleh kosong",
    });
  }

  try {
    const result = await pool.query(
      "UPDATE tasks SET title=$1, description=$2 WHERE id=$3 RETURNING *",
      [title, description, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Task tidak ditemukan",
      });
    }

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({
      message: "Terjadi error server",
    });
  }
};

// DELETE
exports.deleteTask = async (req, res) => {
  const { id } = req.params;

  const result = await pool.query(
    "DELETE FROM tasks WHERE id=$1 RETURNING *",
    [id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Task tidak ditemukan" });
  }

  res.json({ message: "Task berhasil dihapus" });
};