// The Abstract Factory Pattern is a creational design pattern that provides an interface for creating families of related objects without specifying their concrete classes.

// In simple words:
// Abstract Factory is a factory of factories. It creates multiple related objects that are designed to work together.

// 1. Real-world example
// Imagine you are building an application that supports multiple payment gateways.

// Each payment gateway has:
// - Payment Processor
// - Refund Processor
// - Payment Validator

// Payment interface
interface Payment {
  process(amount: number): void;
}

// Refund interface
interface Refund {
  refund(transactionId: string): void;
}

// Validator interface
interface PaymentValidator {
  validate(amount: number): boolean;
}

// Step 2: Implement Razorpay products

class RazorpayPayment implements Payment {
  process(amount: number): void {
    console.log(`Razorpay processing: ₹${amount}`);
  }
}

class RazorpayRefund implements Refund {
  refund(transactionId: string): void {
    console.log(`Razorpay refund: ${transactionId}`);
  }
}

class RazorpayValidator implements PaymentValidator {
  validate(amount: number): boolean {
    return amount > 0 && amount <= 100000;
  }
}

// Step 3: Implement Stripe products

class StripePayment implements Payment {
  process(amount: number): void {
    console.log("strip processing payments ");
  }
}

class StripeRefund implements Refund {
  refund(transactionId: string): void {
    console.log("refund is in process of transaction id ", transactionId);
  }
}

class StripeValidator implements PaymentValidator {
  validate(amount: number): boolean {
    return amount > 0 && amount <= 500000;
  }
}

// Step 4: Create Abstract Factory interface

interface PaymentFactory {
  createPayment(): Payment;

  createRefund(): Refund;

  createValidator(): PaymentValidator;
}

// Step 5: Create concrete factories

class RazorpayFactory implements PaymentFactory {
  createPayment(): Payment {
    return new RazorpayPayment();
  }

  createRefund(): Refund {
    return new RazorpayRefund();
  }

  createValidator(): PaymentValidator {
    return new RazorpayValidator();
  }
}

// Stripe Factory

class StripeFactory implements PaymentFactory {
  createPayment(): Payment {
    return new StripePayment();
  }

  createRefund(): Refund {
    return new StripeRefund();
  }

  createValidator(): PaymentValidator {
    return new StripeValidator();
  }
}

// Step 6: Client implementation
class PaymentService {
  constructor(private factory: PaymentFactory) {}

  processPayment(amount: number): void {
    const validator = this.factory.createValidator();

    if (!validator.validate(amount)) {
      throw new Error("Invalid payment amount");
    }

    const payment = this.factory.createPayment();

    payment.process(amount);
  }

  processRefund(transactionId: string): void {
    const refund = this.factory.createRefund();

    refund.refund(transactionId);
  }
}

// Step 7: Execute the application
// Select Razorpay
const razorpayFactory = new RazorpayFactory();

const razorpayService = new PaymentService(razorpayFactory);

razorpayService.processPayment(5000);
razorpayService.processRefund("TXN_101");

// Select Stripe
const stripeFactory = new StripeFactory();

const stripeService = new PaymentService(stripeFactory);

stripeService.processPayment(5000);
stripeService.processRefund("TXN_102");
