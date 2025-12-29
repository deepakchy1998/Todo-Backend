const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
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
  completed: {
    type: Boolean,
    default: false,
  },
});

const todoSchemaModel = mongoose.model("todoModel", todoSchema);

module.exports = todoSchemaModel;
