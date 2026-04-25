const express = require("express");
const router = express.Router();
const task = require("../controllers/tasksController");

router.get("/tasks", task.getTasks);
router.get("/tasks/:id", task.getTaskById);
router.post("/tasks", task.createTask);
router.put("/tasks/:id", task.updateTask);
router.delete("/tasks/:id", task.deleteTask);

module.exports = router;