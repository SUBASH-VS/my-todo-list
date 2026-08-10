
import todoModel from "../models/todoModel.js"



// list todo from Database
const listTodo = async (req, res) => {

    try {
        const userId = req.userId;
        const todos = await todoModel.find({ userId })
        res.json({ success: true, todos })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}


// add todo to Database
const addTodo = async (req, res) => {

    try {
        const { title } = req.body;
        const userId = req.userId;


        const newTodo = new todoModel({
            userId,
            title,
        })
        const todo = await newTodo.save()
        res.json({ success: true, message: "todo added successfully" })

    } catch (error) {
        console.log(error)
        res.json({ success: true, message: error.message })

    }

}

//update todo from Database
const updateTodo = async (req, res) => {

    try {
        const { id } = req.params;

        const userId = req.userId

        const todo = await todoModel.findOne({ _id: id, userId })

        if (!todo) return res.json({ success: false, message: "Todo not found" })

        todo.completed = !todo.completed

        await todo.save()
        res.json({ success: true, message: "Todo updated Successfully" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

//delete todo from Database

const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const todo = await todoModel.findOneAndDelete({ _id: id, userId })
        if (!todo) {
            return res.json({ success: false, message: "Todo not found" })
        }

        res.json({ success: true, message: "Todo deleted Successfully" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}



export { listTodo, addTodo, updateTodo, deleteTodo }