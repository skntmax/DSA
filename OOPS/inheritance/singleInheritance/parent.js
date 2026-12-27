 class  Bank {
    #acc_no ; // private  variables inside class 
    #balance ;
    #name;
    constructor(name,  balance=0) {
          this.#name = name   
          this.#acc_no  = Math.ceil( 2*Math.random()*1000000000000000)
          this.#balance  = balance
    }
    

    getAccount() {
        return this.#acc_no
    }
    

    getBalance() {
        return this.#balance
    }

     getUsername() {
        return this.#name
    }
}

export let user1 = new Bank("skntmax" ,0   )
export let user2 = new Bank("skntmax2" ,0   )
// console.log(user1.name);


//var let const 

export { Bank}