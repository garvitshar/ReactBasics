import { useState } from 'react'
import UserContexProvider from './context/ContextProvider'
import Login from './Component/Login'
import Profile from './Component/Profile'

function App() {
  
  return (
   <UserContexProvider>
    <Login/>
     <Profile/>
   </UserContexProvider>
  )
}

export default App
