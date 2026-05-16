import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let num = 20
 const [state,setstate]=useState(num)
 function increment() {
  if (state<30) {
     setstate(state + 1)
   console.log(state);
   
  }
 } 
 function decreament() {
  if (state>0) {
     setstate(state - 1)
   console.log(state);
   
  }
 
 }
  return (
    <>
    <h1>Click count is</h1>
    <h2>Count:{state}</h2>
     <button className = 'btn' onClick={increment}>Plus</button> 
     <br></br>
     <button className = 'btn' onClick={decreament}>Minus</button> 

    </>
  )
}

export default App
