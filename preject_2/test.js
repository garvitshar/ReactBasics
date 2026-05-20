
let length = '20';
let numberAllowed = true
let charAllowed = true
let RandomNum = ()=>{
    let alpha = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let num = "0123456789";

    let special = "!@#$%^&*()_+-={}[]|\\:;\"'<>,.?/~`";
     if (numberAllowed) {
            alpha += num;
          }
          if (charAllowed) {
            alpha += special;
          }
          let password = ''
   
        for (let i = 0; i < length; i++) {
         
          let element = Math.floor(Math.random()*alpha.length)

           password += alpha.charAt(element)
        
          
        }
        
        return password
        
        
      
    }
  
  
console.log(RandomNum());
 console.log(Math.floor(Math.random()*10));
 