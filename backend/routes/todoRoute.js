import express from "express"
import authUser from "../middleware/auth.js"
import { addTodo, deleteTodo, listTodo, updateTodo } from "../controllers/todoController.js";


const todoRouter = express.Router();

todoRouter.get("/list", authUser, listTodo)
todoRouter.post("/add", authUser, addTodo)
todoRouter.put("/update/:id", authUser, updateTodo)
todoRouter.delete("/delete/:id", authUser, deleteTodo)


export default todoRouter