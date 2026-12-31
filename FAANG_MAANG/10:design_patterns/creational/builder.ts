// wrong way

// The Builder Design Pattern is a creational design pattern that allows us to construct complex objects step by step.

// In simple words:
// Instead of passing multiple parameters to a constructor, we create an object gradually using separate methods.

// What problem does Builder solve?
// Imagine you are building a cab-booking application like SwiftCab.

// A ride object requires:
// - Pickup location
// - Drop location
// - Customer ID
// - Vehicle type
// - Payment method
// - Coupon code (optional)
// - Return trip (optional)
//     - Special instructions(optional)

interface rideDetails {
  pickup: string | undefined;
  drop: string | undefined;
}

// 1. Too many constructor arguments.
// 2. Difficult to remember parameter positions.
// 3. Optional parameters make the constructor confusing.
// 4. Adding new properties makes the constructor harder to maintain.

class RideBuilder {
  public pickup?: string = "";
  public drop?: string = "";
  constructor(
    pick: string = "default pickup ",
    drop: string = "default   drop ",
  ) {
    this.pickup = pick;
    this.drop = drop;
  }

  setPickup(pickup: string): RideBuilder {
    this.pickup = pickup;
    return this;
  }

  setDropLocation(drop: string): RideBuilder {
    this.drop = drop;
    return this;
  }

  public build(): rideDetails {
    if (!this.pickup || !this.drop) {
      throw new Error("Pickup and drop locations are required");
    }

    let newObj = new RideBuilder(this.pickup, this.drop);
    return { pickup: newObj.pickup, drop: newObj.drop };
  }
}

let newRide = new RideBuilder()
  .setPickup("noida sector 108 ")
  .setDropLocation("gurgram")
  .build();
console.log(newRide);
