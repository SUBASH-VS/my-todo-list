import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { UserAuthContext } from '../context/UserAuthContext'

const Login = () => {

    const [currentState, setCurrentState] = useState("Sign Up")

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const { token, setToken, navigate, backendUrl } = useContext(UserAuthContext)


    const submitHandler = async (e) => {
        e.preventDefault()

        if (currentState === "Sign Up") {
            const response = await axios.post(`${backendUrl}/api/user/register`, {
                name,
                email,
                password
            })
            if (response.data.success) {
                setEmail("")
                setPassword("")
                setCurrentState("Login")

            }
            else {
                toast.error(response.data.message);
            }
        }

        else {
            const response = await axios.post(`${backendUrl}/api/user/login`, {
                email,
                password
            })
            if (response.data.success) {
                setToken(response.data.token)
                localStorage.setItem("todo-token", response.data.token)
            }
            else {
                toast.error(response.data.message)
            }
        }

    }
    useEffect(() => {
        if (token) {
            navigate('/')
        }
    }, [token])

    return (
        <form onSubmit={submitHandler} className='flex flex-col items-center justify-center mt-14 gap-4 w-[90%] sm:max-w-96 m-auto'>

            <div className='inline-flex items-center mb-2 mt-10 '>
                <p className='prata-regular text-3xl'>{currentState}</p>
                <hr className='border-none h-[1.5px] w-8 bg-gray-500 ' />
            </div>

            {
                currentState === "Login" ? '' : <input onChange={(e) => setName(e.target.value)} className='border-1 border-border w-full px-3 py-2' type="text" placeholder='Name' />
            }
            <input value={email} onChange={(e) => setEmail(e.target.value)} className='border-1 border-border w-full px-3 py-2 ' type="text" placeholder='Email' />
            <input value={password} onChange={(e) => setPassword(e.target.value)} className='border-1 border-border w-full px-3 py-2' type="password" placeholder='Password' />

            <div className='flex justify-between w-full text-sm mt-[-8px'>
                <p className='cursor-pointer'>Forget your password?</p>

                {
                    currentState === "Login" ?
                        <p onClick={() => setCurrentState("Sign Up")} className='cursor-pointer' >Create Account</p>
                        :
                        <p onClick={() => setCurrentState("Login")} className='cursor-pointer' >Login Here</p>
                }
            </div>

            <button type="submit" className='px-8 py-2 bg-border text-white text-sm font-light cursor-pointer '>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>




        </form>
    )
}

export default Login
