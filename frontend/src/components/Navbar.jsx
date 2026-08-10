
import { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { UserAuthContext } from '../context/UserAuthContext'


const Navbar = () => {

    const { token, setToken, navigate } = useContext(UserAuthContext)
    const [showDropDown, setShowDropDown] = useState(false)



    const logout = () => {
        localStorage.removeItem("todo-token")
        setToken("")
        setShowDropDown(false)
        navigate('/login')
    }
    return (
        <div>

            <div className='flex w-full  justify-between px-4 sm:px-8 md:px-12 lg:px-20 py-4 sm:py-5 md:py-6 lg:py-7 bg-minor-bg'>

                <div onClick={() => navigate('/')} className='flex items-center gap-3 cursor-pointer'>
                    <img className='w-6 h-6 ' src={assets.logo} alt="" />
                    <h1 className=' text-2xl text-primary-text prata-regular  [text-shadow:0.7px_0_currentColor]'>CHIC LIST</h1>
                </div>

                <div className='flex items-center gap-4'>

                    {/* dropdown menu */}
                    <div className=' relative'>
                        <img onClick={() => { token ? setShowDropDown(prev => !prev) : navigate('/login') }} className='w-5 h-5 cursor-pointer' src={assets.profile} alt="" />

                        {
                            token && showDropDown && (
                                <>

                                    <div className={`absolute right-0 pt-4 z-50 `}  >
                                        <div className='flex flex-col gap-2 w-36 px-5 py-3 text-primary-text bg-slate-100 '>
                                            <p className='cursor-pointer hover:text-secondary-text'>MyProfile</p>
                                            <p onClick={logout} className='cursor-pointer hover:text-secondary-text'>Logout</p>
                                        </div>
                                    </div>
                                </>
                            )

                        }
                    </div>

                </div>



            </div>



        </div>


    )
}

export default Navbar
