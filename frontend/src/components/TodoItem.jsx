import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { ToDoContext } from '../context/ToDoContext'




const TodoItem = ({ id, title, completed }) => {


    const { toggleCompleted, deleteTodo } = useContext(ToDoContext)
    return (
        <div>

            <div className='border-1 border-border rounded-2xl py-6 my-3 flex flex-row items-center'>

                <input className='w-5 h-6 mx-5 accent-border' type="checkbox" checked={completed} onChange={() => toggleCompleted(id)} />
                <p className={`flex-1 text-lg  ${completed ? "line-through text-secondary-text" : "text-primary-text"}`}>{title}</p>
                {/* <button><img className='w-6 h-6 mx-5 cursor-pointer' src={assets.write} alt="" /></button> */}
                <button><img onClick={() => { deleteTodo(id) }} className='w-5 h-5 mr-7 cursor-pointer' src={assets.cancel} alt="" /></button>



            </div>


        </div >
    )
}

export default TodoItem
