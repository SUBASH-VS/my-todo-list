import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDb from './config/mongodb.js'
import dns from "node:dns/promises";
import userRouter from './routes/userRoute.js';
import todoRouter from './routes/todoRoute.js';
dns.setServers(["1.1.1.1", "1.0.0.1"]);  //after i add this two line it db connected

//App Config
const app = express()
const port = process.env.PORT || 4000
connectDb()


//Middlewares
app.use(express.json())
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://my-todo-list-backend-five.vercel.app"
    ]
}))

//API endpoints
app.use("/api/user", userRouter)
app.use("/api/todo", todoRouter)

app.get('/', (req, res) => {
    res.send("API Working")
})

//Start Express Server.js
app.listen(port, () => { console.log("Server started on Port: " + port) })