class Employee { 
    
    #name;

    constructor(obj = {}) {
        this.#name = obj.name;
    }
    
    setName(name) {
        console.log(name);
        this.#name = name;
    }

    getFatherName() {
        return this.#name;
    }
}

class Child extends Employee {
    
    childname = "";

    constructor(childname, father) {
        super({ name: father.getFatherName() });
        this.childname = childname;
    }
}


let father = new Employee();

father.setName("saurabh");

let child1 = new Child("baccha", father);
console.log(child1);
console.log("father name ",  child1.getFatherName());