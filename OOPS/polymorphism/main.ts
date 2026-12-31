class Animal {
  constructor(public name: string) {}
  // common to every animal
  walk(): void {
    console.log(this.name, "walks");
  }

  eat(): void {
    console.log(this.name, "eats");
  }
}

// animal has many forms (comes under hirarchal inheritance )

class Dog extends Animal {
  constructor(public name: string) {
    super(name);
  }

  eat(): void {
    console.log(this.name, "eats pedegree");
  }
}

class mammels extends Animal {
  constructor(public name: string) {
    super(name);
  }

  walk(): void {
    console.log("mammels don't walk they fly ");
  }
}

let d = new Dog("doggy1");

d.eat();
d.walk();
