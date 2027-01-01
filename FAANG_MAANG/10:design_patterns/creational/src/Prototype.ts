// The Prototype Pattern is a creational design pattern that creates new objects by cloning an existing object (prototype) rather than creating objects from scratch.

// It is useful when:
// - Object creation is expensive.
// - You need multiple objects with similar configurations.
// - You want to avoid repeating initialization logic.
// - You need to create copies of existing objects dynamically.

// 1. Real-world example
// Imagine SwiftCab has different cab configurations:
// - Sedan
// - SUV
// - Premium
// Instead of creating and configuring every cab from scratch, we maintain predefined prototypes and clone them whenever a new cab is requested.

enum CarType {
  sedan = "sedan",
  xuv = "xuv",
  suv = "suv",
  truck = "truck",
}

interface CabConfig {
  model: CarType;
  capacity: number;
  ac: boolean;
  farePerKm: number;
}

class Cab implements CabConfig {
  constructor(
    public model: CarType,
    public capacity: number,
    public ac: boolean,
    public farePerKm: number,
  ) {}

  clone(): Cab {
    return new Cab(this.model, this.capacity, this.ac, this.farePerKm);
  }

  display(): void {
    console.log(this.model, this.capacity, this.ac, this.farePerKm);
  }

  setAc(ac: boolean): void {
    this.ac = ac;
  }
}

let sydan1 = new Cab(CarType.sedan, 5, true, 15);
let sydan2 = new Cab(CarType.suv, 4, true, 20);

let xuv = new Cab(CarType.xuv, 8, true, 10);
let xuv2 = xuv.clone();

sydan1.display();
sydan2.display();

// xuv
xuv.display();

// xuv2 clone
xuv2.setAc(false);
xuv2.display();
