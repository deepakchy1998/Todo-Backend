const mongoose = require("mongoose");

const completedTodoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  des: {
    type: String,
    required: true,
  },
  sDate: {
    type: Date,
    required: true,
  },
  eDate: {
    type: Date,
    required: true,
  },
  completedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("CompletedTodo", completedTodoSchema);
