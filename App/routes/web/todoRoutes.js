const express = require("express");
const router = express.Router();

const {
  homePage,
  todoInsert,
  todoList,
  completedTodoList,
  todoComplete,
  todoDelete,
  todoEdit,
} = require("../../controllers/web/todoControllers");

router.get("/",homePage),
router.post("/insert", todoInsert);
router.get("/active", todoList);
router.get("/completed", completedTodoList);
router.put("/edit/:id", todoEdit);
router.put("/complete/:id", todoComplete);
router.delete("/delete/:id", todoDelete);

module.exports = router;
