import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider , Outlet } from 'react-router-dom'
import Layout from './layout.jsx'
import Home from './components/home/Home.jsx'
import About from './components/About/about.jsx'
import Contact from './components/Contact/Contact.jsx'
import UserData from './components/user/User.jsx'
import GetGit from './components/GitHub/GitHub.jsx'

const router = createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },{
         path:"about",
        element:<About/>
      },{
         path:"Contact",
        element:<Contact/>
      }
      ,{
         path:"user",
        element:<UserData/>
      }
      ,{
         path:"user/:UserId",
        element:<UserData/>
      }
      ,{
         path:"Github",
        element:<GetGit/>
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
