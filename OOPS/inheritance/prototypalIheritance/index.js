let Animal = {
    name: "tiger",
    getAnimalName: function () {
         return this.name
    }
}

let puppy = Object.create(Animal)
puppy.bark = function () {
    console.log(this.name , "barks");
}

console.log(Animal.__proto__);

Animal.__proto__.walks = function () {
    console.log(this.name ,"walks as well ");
}




console.log("dog does bark ?",  puppy.bark());
console.log("dog name : ", puppy.getAnimalName());
console.log("dog walsk too ", puppy.walks()); 
