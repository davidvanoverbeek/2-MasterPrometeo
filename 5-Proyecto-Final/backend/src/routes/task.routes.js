const express = require("express");
const isAuth = require("../middlewares/auth");
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/task.controllers");

const taskRoutes = express.Router();
taskRoutes.get("/", isAuth, getTasks);
taskRoutes.post("/", isAuth, createTask);
taskRoutes.put("/:id", isAuth, updateTask);
taskRoutes.delete("/:id", isAuth, deleteTask);

module.exports = taskRoutes;
