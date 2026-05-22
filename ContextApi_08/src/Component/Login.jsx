import React , {useState,useContext} from "react";
import UserContext from "../context/UserContext";
import UserContexProvider from "../context/ContextProvider";
function Login(){
    const {setUser} = useContext(UserContext)
    const [ username ,setUsername] = useState('')
    const [ password ,setPassword] = useState('')
    const handleSubmit =(e)=>{
        e.preventDefault()
        setUser({username})
    }
    return(
        <div>
            <h2>Login</h2>
            <input type="text" placeholder="UserName"
            value={username}
            onChange={(e)=>{
              setUsername(e.target.value)
            }}
            />
            {''}
            <input type="password" placeholder="password"
            value={password}
             onChange={(e)=>{
              setPassword(e.target.value)
            }}
            />
            <button
          onClick={handleSubmit}
            >Submit</button>
        </div>
    )
}
export default Login