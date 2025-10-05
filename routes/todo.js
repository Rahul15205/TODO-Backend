const express = require("express");
const router = express.Router();
const {
  createTodo,
  getAllTodo,
  getTodoById,
  deleteTodoById,
  updateTodoById,
} = require("../controller/todo");

router.post("/", createTodo);

router.get("/", getAllTodo);

router.get("/:id", getTodoById);

router.patch("/:id", updateTodoById);

router.delete("/:id", deleteTodoById);

module.exports = router;
