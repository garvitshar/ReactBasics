import { useState } from "react"

export default function Test() {
    let strpoint = 10
const[count,setcount] = useState(strpoint);


function add() {
    if (count<20) {
        setcount(count+1)
    }
}
function subtract() {
    if (count>0) {
        setcount(count-1)
    }
}
return (
    <>
    <h1>Click count is</h1>
    <h2>Count:{count}</h2>
     <button className = 'btn' onClick={add}>Plus</button> 
     <br></br>
     <button className = 'btn' onClick={subtract}>Minus</button> 

    </>
  )

}
