// try-catch-finally is JavaScript's exception-handling mechanism. It allows you to execute potentially risky code, handle errors gracefully, and perform cleanup operations regardless of whether execution succeeds or fails.

// It is particularly important when working with:
// - Promises and async/await.
// - API calls and network requests.
// - Database operations.
// - File handling.
// - Node.js and NestJS services.
// - Retry mechanisms and Circuit Breaker patterns.

// Important points:
// - JavaScript does not consider division by zero an exception.
// - Once an exception is thrown, normal execution stops.
// - Remaining statements inside try are skipped.
// - Execution moves to the matching catch block if one exists.

function test() {
  try {
    const result = 10 / 0;

    console.log(result);

    throw new Error("Something went wrong");
    console.log("Never executed");
  } catch (err) {
    console.log("entered in catch block");
    console.log(err);
  }
}

function test2() {
  try {
    throw new Error("Something failed");
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
      console.log(error.name);
      console.log(error.stack);
    }
  }
}

console.log(
  " ======= example 1 ========= ======= ======= ======= ======= ======= ======= =======",
);
// test();
// test2();
console.log(
  " ======= example 1 ========= ======= ======= ======= ======= ======= ======= =======",
);

// TypeScript: Why use unknown?
// In TypeScript, caught errors are unknown by default under strict compiler settings.

// Why unknown instead of any?

// Because JavaScript allows throwing anything:

// throw new Error("Failed");
// throw "Something went wrong";
// throw 404;
// throw { code: 500, message: "Server error" };

function test3() {
  try {
    // Risky operation
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
}

console.log(
  " ======= example 2 ========= ======= ======= ======= ======= ======= ======= =======",
);
test3();
console.log(
  " ======= example 2 ========= ======= ======= ======= ======= ======= ======= =======",
);

// 4. Understanding FINALLY
// The finally block executes after try or catch, regardless of whether an exception occurred.

function test4() {
  //   try {
  //     console.log("Try started");
  //     throw new Error("Something failed");
  //   } catch (error) {
  //     console.log("Catch executed");
  //   } finally {
  //     console.log("Finally executed");
  //   }
  // console.log("Success")
  try {
    console.log("Success");
  } catch (error) {
    console.log("Error");
  } finally {
    console.log("Cleanup");
  }
}

test4();
