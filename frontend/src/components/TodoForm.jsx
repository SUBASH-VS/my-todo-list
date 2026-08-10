import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { ToDoContext } from '../context/ToDoContext'

const TodoForm = () => {

    const [input, setInput] = useState("")
    const { addTodo } = useContext(ToDoContext)
    const OnSubmitHandler = (e) => {

        e.preventDefault()
        if (input.trim() === "") return
        addTodo(input)
        setInput("")

    }
    return (
        <div className='w-full' >

            <form onSubmit={OnSubmitHandler} action="" className=' flex flex-row gap-3 items-center justify-center  bg-major-bg '>
                <input value={input} onChange={(e) => setInput(e.target.value)} className='w-full text-lg text-secondary-text border-b-2 border-border  focus:outline-none  focus:text-primary-text' type="text" placeholder='What do you need to do?' />
                <button type='submit' ><img className='w-11 h-10 cursor-pointer' src={assets.addition} alt="" /></button>
            </form>

        </div>
    )
}

export default TodoForm
