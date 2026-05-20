import React from "react"
import { useParams } from "react-router-dom"

export default function UserData() {
 const {UserId} = useParams()
    return(
       <>
       <div className="text-4xl text-black justify-items-center bg-red-300">
        <h1>Hello We Welcome You :{UserId}</h1>
       </div>
       </>
    )
}