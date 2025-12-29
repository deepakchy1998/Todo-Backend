const Todo = require("../../models/web/todo.models");
const CompletedTodo = require("../../models/web/completedTodo.models");


const homePage = (req, res) => {
  try {
    // Normal response
    res.status(200).json({
      message: "Backend is running..."
    });
  } catch (error) {
    // Error response
    res.status(500).json({
      message: "Something went wrong on the server",
      error: error.message
    });
  }
};


// INSERT
const todoInsert = async (req, res) => {
  try {
    const todo = new Todo(req.body);
    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// LIST ACTIVE TODOS
const todoList = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LIST COMPLETED TODOS
const completedTodoList = async (req, res) => {
  try {
    const completedTodos = await CompletedTodo.find();
    res.status(200).json(completedTodos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// COMPLETE TODO (MOVE DATA)
const todoComplete = async (req, res) => {
  try {
    // 1️⃣ Find active todo
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    // 2️⃣ Insert into completed schema
    const completedTodo = new CompletedTodo({
      title: todo.title,
      des: todo.des,
      sDate: todo.sDate,
      eDate: todo.eDate,
    });

    await completedTodo.save();

    // 3️⃣ Delete from active schema
    await Todo.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Todo completed successfully",
      completedTodo,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE TODO (ACTIVE or COMPLETED)
const todoDelete = async (req, res) => {
  try {
    // Try deleting from active Todo collection first
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);

    if (deletedTodo) {
      return res.status(200).json({ message: "Active todo deleted successfully" });
    }

    // If not found in active, try deleting from CompletedTodo collection
    const deletedCompleted = await CompletedTodo.findByIdAndDelete(req.params.id);

    if (deletedCompleted) {
      return res.status(200).json({ message: "Completed todo deleted successfully" });
    }

    // Not found in either collection
    return res.status(404).json({ message: "Todo not found" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// EDIT TODO (ACTIVE or COMPLETED)
const todoEdit = async (req, res) => {
  try {
    // Try updating in active Todo collection
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (updatedTodo) {
      return res.status(200).json({ message: "Active todo updated successfully", updatedTodo });
    }

    // If not found in active, try updating in CompletedTodo collection
    const updatedCompleted = await CompletedTodo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (updatedCompleted) {
      return res.status(200).json({ message: "Completed todo updated successfully", updatedCompleted });
    }

    return res.status(404).json({ message: "Todo not found" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  homePage,
  todoInsert,
  todoList,
  completedTodoList,
  todoComplete,
  todoDelete,
  todoEdit,
};
