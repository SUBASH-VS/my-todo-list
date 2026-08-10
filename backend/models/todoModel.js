import mongoose from "mongoose";


const todoSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
}, { timestamps: true })

const todoModel = mongoose.model.todo || new mongoose.model("todo", todoSchema)

export default todoModel;