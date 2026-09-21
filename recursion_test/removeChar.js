const readline = require('readline');
const rl= readline.Interface({
     input: process.stdin,
    output: process.stdout
})
let str = "baccad"

function removeChar(str , i=0, res = "", char) {
   if(str.length==0 ) return res 

   if(str[i]=="a") {
    return removeChar(str.substr(i+1,), 0 ,res ,char)
   }

   res = res+str[i]
   return  removeChar(str.substr(i+1,) , 0, res,char)
}


rl.question("Enter a string: ", (str) => {
    console.log("Result:", removeChar(str));


            rl.question("Enter Character ", (char) => {
            console.log("Result:", removeChar(str,0,"",char));
            rl.close();
                });

    // rl.close();
});

// console.log(removeChar(str));