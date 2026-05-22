import React, { useEffect, useState } from "react";
import Header from "../Header/Header";

export default function GetGit() {
  
    const [data,setData] = useState('')
    useEffect(()=>{
        fetch('https://api.github.com/users/garvitshar')
        .then((response)=>response.json())
        .then((data)=>{
            setData(data)
        })
    },[])
      return(
       <>
       <div className="text-4xl text-black justify-items-center bg-red-300">
        <h1>Your Git followers :{data.followers}</h1>
        <img src={data.avatar_url} alt="Git-picture" width="150"></img>
       </div>
       </>
    )
}  