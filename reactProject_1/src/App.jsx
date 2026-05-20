import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setcolor] = useState('olive')
 
  return (
    <div className=' w-full h-screen' style={{ backgroundColor: color }}>
      <div className='flex justify-center justify-self-center flex-wrap gap-6 shadow-lg px-3 py-1 w-170 '>
        <button onClick={()=>{setcolor('red')}} className='flex flex-wrap justify-center px-3 py-2 border rounded-md text-white' style={{backgroundColor:'red'}}>
          red
        </button>
        <button onClick={()=>{setcolor('blue')}} className='flex flex-wrap justify-center px-3 py-2 border rounded-md text-white' style={{backgroundColor:'blue'}}>
          blue
        </button>
        <button onClick={()=>{setcolor('green')}} className='flex flex-wrap justify-center px-3 py-2 border rounded-md text-white' style={{backgroundColor:'green'}}>
          green
        </button>
        <button onClick={()=>{setcolor("purple")}} className='flex flex-wrap justify-center px-3 py-2 border rounded-md text-white' style={{backgroundColor:'purple'}}>
          purple
        </button>
      </div>
        <button onClick={()=>{setcolor("olive")}} className='flex flex-wrap my-6 justify-self-center px-10  py-2 bg-olive-600 border rounded-md text-white'>
          reset
        </button>
    </div>
  )
}

export default App
