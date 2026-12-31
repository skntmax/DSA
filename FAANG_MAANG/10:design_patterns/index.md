1. What is a Design Pattern?
   A design pattern is a reusable, proven solution template to a commonly occurring problem in software design.

It describes how to structure and organize code to make software:

- Reusable
- Maintainable
- Scalable
- Flexible
- Loosely coupled
- Easier to test
- Easier to extend

  1.1 Real-life example
  Imagine a payment application supporting :

- UPI
- Credit Card
- Debit Card
- Net Banking
- Wallet

Creational Patterns

1. Singleton
2. Factory Method
3. Abstract Factory
4. Builder
5. Prototype
   Structural Patterns
6. Adapter
7. Bridge
8. Composite
9. Decorator
10. Facade
11. Flyweight
12. Proxy
    Behavioral Patterns
13. Chain of Responsibility
14. Command
15. Interpreter
16. Iterator
17. Mediator
18. Memento
19. Observer
20. State
21. Strategy
22. Template Method
23. Visitor

most important :

1. Singleton
2. Factory Method
3. Abstract Factory
4. Builder
5. Prototype

- 2. Structural Design Pattern
- 1. Adapter

2. Bridge
3. Composite
4. Decorator
5. Facade
6. Flyweight
7. Proxy

. 3: Behavioral Design Patterns

1. Chain of Responsibility
2. Command
3. Interpreter
4. Iterator
5. Mediator
6. Memento
7. Observer
8. State
9. Strategy
10. Template Method
11. Visitor

4 : Object-Oriented Design Principles

1. Encapsulation
2. Abstraction
3. Inheritance
4. Polymorphism
5. Dependency Injection
6. Inversion of Control
7. Interface Segregation
8. Open/Closed Principle
9. Liskov Substitution Principle

5 : Enterprise Application Design Patterns

1. Repository Pattern
2. Service Layer Pattern
3. Unit of Work
4. Data Transfer Object (DTO)
5. Active Record
6. Domain Model
7. Specification Pattern
8. Dependency Injection
9. Module Pattern

6: Microservices Design Patterns

1. API Gateway
2. Service Discovery
3. Circuit Breaker
4. Retry Pattern
5. Timeout Pattern
6. Bulkhead Pattern
7. Saga Pattern : DONE
8. CQRS : DONE
9. Event Sourcing : DONE
10. Transactional Outbox : DONe
11. Database per Service :
12. Strangler Fig
13. Sidecar Pattern :
14. Ambassador Pattern
15. Branch by Abstraction

7: Event-Driven Architecture Patterns

1. Pub/Sub
2. Event Notification
3. Event-Carried State Transfer
4. Event Sourcing
5. Message Queue
6. Competing Consumers
7. Dead Letter Queue (DLQ)
8. Idempotent Consumer
9. Message Deduplication
10. Consumer Groups
11. Event Replay
12. Exactly-Once Processing Concepts

8: Caching Design Patterns

1. Cache-Aside : store in db , then store in cache and starts reading cache at first level
   Cache-Aside : App checks cache App updates DB/cache
   Read-Through : Cache loads missing data Depends on write policy
   Write-Through : Read from cache Cache + DB synchronously
   Write-Behind : Read from cache Cache first, DB asynchronously
   Read-Around : DB on cache miss Usually DB directly
   Refresh-Ahead : Cache proactively refreshed Background refresh

9 : Concurrency and Distributed System Patterns

1. Leader Election
2. Distributed Lock
3. Heartbeat
4. Lease
5. Consistent Hashing
6. Sharding
7. Replication
8. Rate Limiting
9. Token Bucket
10. Leaky Bucket
11. Queue-Based Load Leveling
12. Backpressure
13. Fan-Out / Fan-In

10 : JavaScript / TypeScript Implementation Patterns

1. Module Pattern
2. Revealing Module Pattern
3. Functional Programming
4. Middleware Pattern
5. Higher-Order Functions
6. Callback Pattern
7. Promise Pattern
8. Async/Await
9. Event Emitter
10. Dependency Injection
11. Functional Composition

11 : NestJS-Specific Design Patterns

1. Provider Pattern
2. Module Pattern
3. Middleware
4. Guards
5. Interceptors
6. Pipes
7. Exception Filters
8. Custom Decorators
9. Dynamic Modules
10. Custom Providers
11. Repository Abstraction
12. CQRS Module

12 : Interview Preparation

1. Frequently Asked Design Pattern Questions
2. Design Pattern Identification
3. Pattern Comparison Questions
4. Real-World Implementation Questions
5. Low-Level Design (LLD)
6. Machine Coding Rounds
7. Common Design Mistakes
8. Performance and Scalability Trade-offs
