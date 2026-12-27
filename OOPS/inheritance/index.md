# Inheritance in JavaScript

Inheritance allows one class or object to acquire properties and methods from another class or object.

JavaScript uses **prototypal inheritance** as its underlying mechanism. ES6 classes provide convenient syntax using `extends` and `super()`.

## Common inheritance patterns

1.  Single inheritance
2.  Multilevel inheritance
3.  Hierarchical inheritance
4.  Multiple inheritance
5.  Hybrid inheritance

---

## 1. Single Inheritance

One child class inherits from one parent class.

```mermaid
graph TD
    A["Animal<br/>eat()"] --> B["Dog<br/>bark() + inherited eat()"]
```

```javascript
class Animal {
  eat() {
    console.log("Animal is eating");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Dog is barking");
  }
}

const dog = new Dog();

dog.eat();
dog.bark();
```

**Output:**

```text
Animal is eating
Dog is barking
```

`Dog` inherits the `eat()` method from `Animal`.

---

## 2. Multilevel Inheritance

A class inherits from a child class, creating an inheritance chain.

```mermaid
graph TD
    A["Animal<br/>eat()"] --> B["Dog<br/>bark()"]
    B --> C["Puppy<br/>play()"]
```

```javascript
class Animal {
  eat() {
    console.log("Eating");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Barking");
  }
}

class Puppy extends Dog {
  play() {
    console.log("Playing");
  }
}

const puppy = new Puppy();

puppy.eat();
puppy.bark();
puppy.play();
```

**Output:**

```text
Eating
Barking
Playing
```

`Puppy` can access methods from both `Dog` and `Animal` through the prototype chain.

---

## 3. Hierarchical Inheritance

Multiple child classes inherit from the same parent class.

```mermaid
graph TD
    A["Animal<br/>eat()"] --> B["Dog<br/>bark()"]
    A --> C["Cat<br/>meow()"]
```

```javascript
class Animal {
  eat() {
    console.log("Eating");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Barking");
  }
}

class Cat extends Animal {
  meow() {
    console.log("Meowing");
  }
}

const dog = new Dog();
const cat = new Cat();

dog.eat();
dog.bark();

cat.eat();
cat.meow();
```

**Output:**

```text
Eating
Barking
Eating
Meowing
```

Both child classes reuse the common `eat()` method.

---

## 4. Multiple Inheritance

One child class inherits functionality from multiple parent classes.

```mermaid
graph TD
    A["Father<br/>drive()"] --> C["Child<br/>drive() + cook()"]
    B["Mother<br/>cook()"] --> C
```

### Does JavaScript support multiple inheritance directly?

No. A JavaScript class cannot directly extend multiple classes.

```javascript
// Invalid JavaScript syntax
class Child extends Father, Mother {
}
```

However, multiple inheritance-like behavior can be achieved using:

- Mixins
- Composition
- Object delegation

### Approach 1: Using object mixins

A mixin is a reusable collection of methods that can be added to a class.

```mermaid
graph TD
    A["canDrive<br/>drive()"] -->|Object.assign| C["Child.prototype"]
    B["canCook<br/>cook()"] -->|Object.assign| C
    C --> D["child instance"]
```

```javascript
const canDrive = {
  drive() {
    console.log("Driving");
  },
};

const canCook = {
  cook() {
    console.log("Cooking");
  },
};

class Child {}

Object.assign(Child.prototype, canDrive, canCook);

const child = new Child();

child.drive();
child.cook();
```

**Output:**

```text
Driving
Cooking
```

Methods are copied to `Child.prototype`.

### Approach 2: Class-based mixins

```mermaid
graph TD
    A["Person"] --> B["CanCook(Person)<br/>cook()"]
    B --> C["CanDrive(...)<br/>drive()"]
    C --> D["Child"]
```

```javascript
const CanDrive = (Base) =>
  class extends Base {
    drive() {
      console.log("Driving");
    }
  };

const CanCook = (Base) =>
  class extends Base {
    cook() {
      console.log("Cooking");
    }
  };

class Person {}

class Child extends CanDrive(CanCook(Person)) {}

const child = new Child();

child.drive();
child.cook();
```

**Output:**

```text
Driving
Cooking
```

This approach builds a prototype chain using reusable class factories rather than directly extending multiple classes.

---

## 5. Hybrid Inheritance

Hybrid inheritance combines two or more inheritance patterns.

For example, hierarchical and multilevel inheritance.

```mermaid
graph TD
    A["Animal<br/>eat()"] --> B["Dog<br/>bark()"]
    A --> C["Cat<br/>meow()"]
    B --> D["Puppy<br/>play()"]
```

```javascript
class Animal {
  eat() {
    console.log("Eating");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Barking");
  }
}

class Cat extends Animal {
  meow() {
    console.log("Meowing");
  }
}

class Puppy extends Dog {
  play() {
    console.log("Playing");
  }
}

const puppy = new Puppy();
const cat = new Cat();

puppy.eat();
puppy.bark();
puppy.play();

cat.eat();
cat.meow();
```

**Output:**

```text
Eating
Barking
Playing
Eating
Meowing
```

- `Animal -> Dog, Cat`: Hierarchical inheritance.
- `Animal -> Dog -> Puppy`: Multilevel inheritance.
- Both combined: Hybrid inheritance.

---

## 6. Prototypal Inheritance in JavaScript

This is the underlying inheritance mechanism of JavaScript.

Every ordinary object has an internal prototype reference. JavaScript searches the prototype chain when a property is not found on the object itself.

### Example using Object.create()

```javascript
const animal = {
  eat() {
    console.log("Eating");
  },
};

const dog = Object.create(animal);

dog.bark = function () {
  console.log("Barking");
};

dog.eat();
dog.bark();
```

**Output:**

```text
Eating
Barking
```

### Prototype chain diagram

```mermaid
graph TD
    A["dog object<br/>bark()"] -->|Prototype| B["animal object<br/>eat()"]
    B -->|Prototype| C["Object.prototype<br/>toString(), hasOwnProperty()"]
    C -->|Prototype| D["null"]
```

When executing:

```javascript
dog.eat();
```

JavaScript searches in the following order:

1.  Check whether `eat()` exists on `dog`.
2.  Check the prototype of `dog`, which is `animal`.
3.  Find `eat()` on `animal`.
4.  If the property is not found, continue up the chain until `null`.

### Verify the prototype

```javascript
console.log(Object.getPrototypeOf(dog) === animal);

// true
```

---

## 7. Inheritance Using Constructor Functions

Before ES6 classes, constructor functions and prototypes were commonly used.

```mermaid
graph TD
    A["dog instance"] -->|Prototype| B["Dog.prototype<br/>bark()"]
    B -->|Prototype| C["Animal.prototype<br/>eat()"]
    C -->|Prototype| D["Object.prototype"]
    D -->|Prototype| E["null"]
```

```javascript
function Animal(name) {
  this.name = name;
}

Animal.prototype.eat = function () {
  console.log(`${this.name} is eating`);
};

function Dog(name) {
  Animal.call(this, name);
}

Dog.prototype = Object.create(Animal.prototype);

Dog.prototype.constructor = Dog;

Dog.prototype.bark = function () {
  console.log(`${this.name} is barking`);
};

const dog = new Dog("Tommy");

dog.eat();
dog.bark();
```

**Output:**

```text
Tommy is eating
Tommy is barking
```

### Important lines

**1. Call the parent constructor**

```javascript
Animal.call(this, name);
```

Initializes parent instance properties using the child instance as `this`.

**2. Establish prototype inheritance**

```javascript
Dog.prototype = Object.create(Animal.prototype);
```

Creates a new prototype object that delegates to `Animal.prototype`.

**3. Restore the constructor reference**

```javascript
Dog.prototype.constructor = Dog;
```

Restores the conventional constructor reference after replacing `Dog.prototype`.

---

## Quick Comparison

Type Direct class support Mechanism

---

Single Yes extends
Multilevel Yes Chained extends
Hierarchical Yes Shared parent
Multiple No Mixins / composition
Hybrid Depends on structure Combined patterns
Prototypal Native mechanism Object.create() / prototypes
Constructor-based Yes Constructor functions and prototypes

## Key Interview Points

- JavaScript is prototype-based, not traditionally class-based.
- ES6 classes use prototype inheritance underneath.
- A class can directly extend only one superclass.
- Mixins provide multiple inheritance-like behavior.
- Inherited methods are generally shared through the prototype chain rather than copied to each instance.
- Prefer `Object.getPrototypeOf()` over the legacy `__proto__` accessor.
