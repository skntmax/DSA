import { Bank, user1 , user2 } from "./parent.js"

//  multilevel  inheritance 
class  DebitAccUser extends  Bank{
    #accType; #canTakeLoan=false
     constructor(bankUser)  {
         super(bankUser.getUsername(),bankUser.getBalance())
         this.#accType ="debit"
     }

     getAccountType() {
        return  this.#accType
    } 
    

     catTakeLoan() {
         return this.#canTakeLoan 
     }
    
}

class  creditAccUser extends  Bank{
    #accType; #canTakeLoan = true
     constructor(bankUser)  {
         super(bankUser.getUsername(),bankUser.getBalance())
         this.#accType ="credit"
     }

     getAccountType() {
        return  this.#accType
     }
    
    catTakeLoan() {
         return this.#canTakeLoan 
    }
}






let newDebitUser = new DebitAccUser(user1 ) // constructore  expect Bank accout user as an object 
console.log("username : ", newDebitUser.getUsername());
console.log("account number : ", newDebitUser.getAccount());
console.log("user type :",newDebitUser.getAccountType());

console.log("===============================================================");
let  newCreditUser = new creditAccUser(user2)
console.log("username : ", newCreditUser.getUsername());
console.log("account number : ", newCreditUser.getAccount());
console.log("user type :",newCreditUser.getAccountType());

