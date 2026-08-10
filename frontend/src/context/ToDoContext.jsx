import { createContext, useContext, useEffect, useState } from "react";
import { UserAuthContext } from "./UserAuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import { Meta } from "react-router-dom";



export const ToDoContext = createContext();

const ToDoContextProvider = (props) => {

    const { isLoggedIn, token, backendUrl } = useContext(UserAuthContext)







    // listing Todos in guestMode
    const [todos1, setTodos1] = useState(() => {
        const savedTodo = localStorage.getItem("guestTodos")

        if (savedTodo) return JSON.parse(savedTodo)

        return []
    })


    useEffect(() => {
        if (!isLoggedIn) {
            localStorage.setItem("guestTodos", JSON.stringify(todos1))
        }
    }, [todos1, isLoggedIn])


    //listing Todos while LoggedIn
    const getTodo = async () => {

        try {

            const response = await axios.get(`${backendUrl}/api/todo/list`, { headers: { token } })


            setTodos1(response.data.todos)


        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }
    useEffect(() => {
        if (!isLoggedIn) return;
        getTodo();
    }, [isLoggedIn, token])





    const toggleCompleted = async (id) => {
        //updating todo in guestMode
        if (!isLoggedIn) {
            const updatedTodo = todos1.map((todo) => {
                if (todo._id === id) {
                    return {
                        ...todo,
                        completed: !todo.completed,
                    }
                } else {
                    return todo

                }
            })
            setTodos1(updatedTodo)

        }
        //updating todo while LoggedIn
        else {
            try {
                const response = await axios.put(`${backendUrl}/api/todo/update/${id}`, {}, { headers: { token } })
                if (response.data.success) {
                    getTodo()
                }
            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }


    }


    const addTodo = async (title) => {

        //Adding todo in guestMode
        if (!isLoggedIn) {
            const newTodo = {
                _id: crypto.randomUUID(),
                title: title,
                completed: false,
                createdAt: Date.now(),
                updatedAt: Date.now(),
            }

            setTodos1(prevTodos => [...prevTodos, newTodo])
            return;
        }
        //Adding todo while LoggedIn
        else {
            try {
                const response = await axios.post(`${backendUrl}/api/todo/add`, { title }, { headers: { token } })
                if (response.data.success) {
                    getTodo()
                }

            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }

    }

    const deleteTodo = async (id) => {
        if (!isLoggedIn) {
            const updatedTodo = todos1.filter(todo => todo._id !== id)
            setTodos1(updatedTodo)
        } else {
            try {
                const response = await axios.delete(`${backendUrl}/api/todo/delete/${id}`, { headers: { token } })
                if (response.data.success) {
                    getTodo();
                }

            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }
    }









    const value = {
        todos: todos1,
        toggleCompleted,
        addTodo,
        deleteTodo,
    }

    return (
        <ToDoContext.Provider value={value}>
            {props.children}
        </ToDoContext.Provider>
    )

}
export default ToDoContextProvider;