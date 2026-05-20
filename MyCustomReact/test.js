import Render from "./customReact.js";

function event() {
     window.location.href = "https://www.google.com"
    
}
const User ={
    type :'button',
    props:{
        className:'btn',
    },
    children:'click me '
}
export const cont = document.querySelector("#root")
Render(User,cont);
export default Render