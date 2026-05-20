const Tree ={
    type :'a',
    props:{
        href:'https://www.google.com',
        target:'_blank'
    },
    children:'click me to visit the site'
}
const Container = document.querySelector('#root')
const Render = (Reactelement,Elem)=>{
 let Element = document.createElement(Reactelement.type);
 for (const key in Reactelement.props) {
    const prop = Reactelement.props[key]
   Element.setAttribute(key,prop)
 }
 Element.textContent = Reactelement.children;
 Elem.appendChild(Element)
}
// Render(Tree,Container)

 export default Render 