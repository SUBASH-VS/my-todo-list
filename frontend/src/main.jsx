import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ToDoContextProvider from './context/ToDoContext.jsx'
import UserAuthContextProvider from './context/UserAuthContext.jsx'


createRoot(document.getElementById('root')).render(

  <BrowserRouter>
    <UserAuthContextProvider>
      <ToDoContextProvider>
        <App />
      </ToDoContextProvider>
    </UserAuthContextProvider>
  </BrowserRouter>,
)
