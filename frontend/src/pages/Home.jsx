import React from 'react'
import Navbar from '../components/Navbar'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'
import TodoItem from '../components/TodoItem'
import Title from '../components/Title'


const Home = () => {
    return (
        <div>




            <div className='flex justify-center min-h-screen '>
                <div className=' flex flex-col gap-5 w-full md:w-[40%] m-10 md:m-0'>

                    <Title />
                    <TodoForm />
                    <TodoList />
                </div>
            </div>






        </div>
    )
}

export default Home
