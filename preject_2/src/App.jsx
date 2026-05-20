import { useState, useCallback, useRef, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [numberAllowed,setNum] = useState(false)
  const [charAllowed,setChar] = useState(false)
  const [password, setpassword] = useState('')
  const [length, setlength] = useState(8)
  const passwordRef = useRef(null)
  const copypassword = useCallback(()=>{
    window.navigator.clipboard.writeText(password)
    passwordRef.current?.select()
  },[password])

  let RandomNum = () => {
    let alpha = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let num = "0123456789";

    let special = "!@#$%^&*()";
    let pass = "";
    console.log(numberAllowed);
    
    if (numberAllowed) {
      alpha += num;
    }
    if (charAllowed) {
      alpha += special;
    }
    for (let i = 0; i < length; i++) {

      const element = Math.floor(Math.random() * alpha.length);
      pass += alpha.charAt(element)
    }
    setpassword(pass)

  }

let copy = ''
useEffect(() => {
   RandomNum()
}, [length, numberAllowed, charAllowed])
 
  // useEffect(() => {
  //   RandomNum()
    

  // }, [RandomNum])

  return (
    <>
      <h1 className='text-2xl my-3 font-serif'>Password-Generator</h1>
      <div className='w-max px-2.5 h-50 bg-red-100 flex justify-center-safe rounded-2xl mx-3.5 flex-col'>
        <div className='flex'>
          <input
            type='text'
            value={password}
            placeholder='Password'
            className='bg-white h-10 px-3 w-210 rounded-l-2xl'
            readOnly
            ref={passwordRef}
          />
          <button
          onClick={copypassword}
           className='outline-none cursor-pointer bg-white border rounded-r-2xl h-10 py-0.5 px-3 border-white shrink-0'>copy
           </button>
        </div>
           
        <div className='flex justify-center mt-7 text-xl  items-center text-blue-600'>
          <button
          onClick={RandomNum}
           className='outline-none mr-30 cursor-pointer bg-white border rounded-2xl h-10 py-0.5 px-3 border-white shrink-0'>Next
           </button>
          <input
            type='range'
            className='cursor-pointer h-10 mr-5  w-70 rounded-2xl'
            min={6}
            id='range'
            max={100}
            defaultValue={8}
            onChange={(e)=>{
              setlength(e.target.value)
            }}
          />
          <label className='font-bold '>Length:{length}</label>
          <input
            type='checkbox'
            defaultChecked={numberAllowed}
            id='numberinput'
            className='cursor-pointer ml-10 '
            onClick={(e)=>{
              if (numberAllowed == false) {
               setNum(true)
              }else{
              setNum(false)
              }
            }}
          />
          <label className='font-bold'>Number</label>
          <input
            type='checkbox'
            defaultChecked={charAllowed}
            id='numberinput'
            className='cursor-pointer ml-10 '
              onClick={(e)=>{
              if (charAllowed == false) {
               setChar(true)
              }else{
              setChar(false)
              }}}
          />
          <label className='font-bold'>Character</label>
        </div>
      </div>
    </>
  )
}

export default App