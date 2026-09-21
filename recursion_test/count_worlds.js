let str = "Rather , than pushing back and error-handling behavior between the two approaches. " 

function  cw(str, i=0 , res= []) {

    if(str.length==0) {
        return res 
    }

    if(str.length) {
        if(str[i]==" " || str[i]=="." || str[i]==",") {
             if(i>0) {
             // found element
             res.push(str.substr(0 , i+1).trim()) 
             return cw(str.substr(i+1,) , 0 , res )    
             }

             return cw(str.substr(i+1 , ) , 0 , res)
          }  
      }
      
      return  cw(str , i+1 , res )
}

let toalWords = cw(str)
console.log(toalWords);
console.log(toalWords.length);