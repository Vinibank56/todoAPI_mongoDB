const { required, boolean } = require('joi');
const mongoose = require('mongoose');

const todo_Schema = new mongoose.Schema(
    {
        task: {
            type: String,
            required: true
        },

        completed: {
            type: Boolean
        }
    }, {timestamps: true}
);

const TodoModel = mongoose.model("Todo", todo_Schema);

module.exports = TodoModel;