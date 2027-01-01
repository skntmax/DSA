// Strategy Design Pattern (TypeScript)
// The Strategy Pattern is a behavioral design pattern that allows you to define multiple algorithms, encapsulate each one in a separate class, and make them interchangeable at runtime.

// Instead of writing multiple if-else or switch conditions, you delegate the behavior to the appropriate strategy.

// 1. Real-world example
// Consider a cab booking application like SwiftCab.

// Customers can pay using:
// - UPI
// - Credit/Debit Card
// - Wallet
// - Cash

// tradiitonal way
// class PaymentService {
//   pay(type: string, amount: number) {
//     if (type === "UPI") {
//       console.log(`Paying ${amount} using UPI`);
//     } else if (type === "CARD") {
//       console.log(`Paying ${amount} using Card`);
//     } else if (type === "WALLET") {
//       console.log(`Paying ${amount} using Wallet`);
//     }
//   }
// }

// Problems:
// - Every new payment method requires modifying this class.
// - Too many conditional statements.
// - Violates the Open/Closed Principle.
// - Difficult to test individual payment methods.

// 1 : we will make  interface for common operation

interface PaytmentStratgey {
  pay(amount: number): void;
}

class UpiPayment implements PaytmentStratgey {
  pay(amount: number): void {
    console.log("upi payment proceeed ");
  }
}

class CardPayment implements PaytmentStratgey {
  pay(amount: number): void {
    console.log("card payment proceeed ");
  }
}

class WalletPayment implements PaytmentStratgey {
  pay(amount: number): void {
    console.log("wallet payment proceeed ");
  }
}

class PaymentService2 {
  constructor(private paymentStrategy: PaytmentStratgey) {}

  setStrategy(strategy: PaytmentStratgey) {
    this.paymentStrategy = strategy;
  }

  checkout(amount: number): void {
    this.paymentStrategy.pay(amount);
  }
}

let newPayment = new PaymentService2(new UpiPayment());
newPayment.checkout(200);

newPayment.setStrategy(new WalletPayment());
newPayment.checkout(300);
