import React, { useContext } from 'react'
import TodoItem from './TodoItem'
import { ToDoContext } from '../context/ToDoContext'




const TodoList = () => {

    const { todos } = useContext(ToDoContext)
    return (
        <div>
            {
                todos.map((todo, index) => (
                    <TodoItem key={index} id={todo._id} title={todo.title} completed={todo.completed} />
                ))
            }
        </div>
    )
}

export default TodoList
