import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";


export const UserAuthContext = createContext();

const UserAuthContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [token, setToken] = useState(() => {
        return localStorage.getItem("todo-token") || ""
    });

    const isLoggedIn = !!token

    const navigate = useNavigate()

    const value = {
        token,
        setToken,
        navigate,
        isLoggedIn,
        backendUrl
    }

    return (
        <UserAuthContext.Provider value={value}>
            {props.children}
        </UserAuthContext.Provider>
    )









}
export default UserAuthContextProvider


