# Node.js Interview Questions & Answers

## Basic to Advanced --- Interview Revision Guide

A practical collection of frequently asked Node.js interview questions,
arranged from fundamentals to production-level topics. Answers are
concise, with code examples where useful.

------------------------------------------------------------------------

## 1. Node.js Fundamentals

### 1. What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime built on
Chrome's V8 JavaScript engine. It allows JavaScript to run outside the
browser, commonly for APIs, backend services, CLI tools, and real-time
applications.

### 2. Is Node.js a programming language or a framework?

Neither. Node.js is a JavaScript runtime environment. Express and NestJS
are frameworks that run on Node.js.

### 3. What is the V8 engine?

V8 is Google's JavaScript engine. It parses and compiles JavaScript into
machine code and executes it. Node.js embeds V8 to execute JavaScript
outside the browser.

### 4. Is Node.js single-threaded?

JavaScript execution in a typical Node.js process runs on one main
thread and one event loop. However, Node.js also uses operating-system
facilities, a libuv thread pool, and can use Worker Threads or child
processes for parallel work.

### 5. Why is Node.js considered fast?

It uses the V8 engine, non-blocking I/O, and an event-driven
architecture. It is particularly effective for I/O-heavy workloads. It
is not automatically ideal for CPU-heavy work.

### 6. What is npm?

npm is the default package manager commonly used with Node.js. It
installs dependencies, manages package versions, and runs scripts
defined in `package.json`.

### 7. What is the difference between `dependencies` and `devDependencies`?

-   `dependencies`: Packages required when the application runs in
    production.
-   `devDependencies`: Tools generally needed for development, testing,
    linting, or building.

### 8. What is `package.json`?

It is a project manifest containing metadata, scripts, dependencies,
version information, and configuration.

### 9. What is `package-lock.json`?

It records the resolved dependency tree and versions so installs can be
reproduced more consistently. Commit it for applications.

### 10. What is the difference between CommonJS and ES Modules?

CommonJS uses `require()` and `module.exports`. ES Modules use `import`
and `export`. Node.js supports both, with module interpretation
controlled by file extensions and package configuration.

``` js
// CommonJS
const fs = require('node:fs');
module.exports = { value: 10 };

// ES Modules
import fs from 'node:fs';
export const value = 10;
```

### 11. What is the purpose of `__dirname` and `__filename`?

In CommonJS, `__dirname` is the current module's directory and
`__filename` is its full filename. They are not directly available as
globals in ES Modules; use `import.meta.url` with URL utilities.

### 12. What is the difference between `process` and `global`?

`process` exposes information and controls for the current Node.js
process, such as environment variables and exit status. `global` is the
global object in Node.js.

------------------------------------------------------------------------

## 2. Asynchronous JavaScript and Event Loop

### 13. What is synchronous vs asynchronous execution?

Synchronous operations execute sequentially and block the current
execution until they finish. Asynchronous operations allow other work to
proceed while waiting for an operation such as I/O.

### 14. What is the event loop?

The event loop coordinates execution of JavaScript callbacks and
asynchronous operations. It allows Node.js to handle many I/O operations
without dedicating a JavaScript thread to each one.

### 15. What is libuv?

libuv is a C library used by Node.js for its event loop, asynchronous
I/O abstractions, and thread pool.

### 16. What are the main event loop phases?

Commonly described phases include: 1. Timers 2. Pending callbacks 3.
Idle, prepare (internal) 4. Poll 5. Check 6. Close callbacks

The exact scheduling details can vary by Node.js version and context.

### 17. What is the difference between `setTimeout()` and `setImmediate()`?

`setTimeout(callback, 0)` schedules a timer callback after a minimum
threshold. `setImmediate()` schedules a callback for the check phase.
Their relative order can depend on where they are scheduled.

### 18. What is `process.nextTick()`?

It schedules a callback to run after the current operation completes,
before the event loop continues to its next phase. Excessive recursive
use can starve I/O.

### 19. What are microtasks?

Microtasks include Promise reaction callbacks. Node.js also has the
`process.nextTick()` queue, which has special scheduling priority
relative to Promise microtasks.

### 20. What is callback hell?

Deeply nested callbacks that make code difficult to read, maintain, and
handle errors in. Promises and `async/await` help flatten asynchronous
control flow.

### 21. What are Promises?

A Promise represents the eventual completion or failure of an
asynchronous operation. Its states are pending, fulfilled, and rejected.

### 22. What is `async/await`?

Syntax built on Promises that makes asynchronous code look more
sequential.

``` js
async function getUser() {
  try {
    const user = await fetchUser();
    return user;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
```

### 23. Difference between `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any`?

-   `Promise.all`: Fulfills when all fulfill; rejects as soon as one
    rejects.
-   `Promise.allSettled`: Waits for every Promise to settle.
-   `Promise.race`: Settles with the first Promise to settle.
-   `Promise.any`: Fulfills with the first fulfilled Promise; rejects
    with `AggregateError` if all reject.

### 24. Does `await` block Node.js?

It suspends the execution of the current async function until the
Promise settles. It does not block the entire JavaScript thread while
waiting for a normal asynchronous Promise.

### 25. How do you handle errors in asynchronous code?

Use `try/catch` with `async/await`, `.catch()` with Promises, and
error-first callbacks for callback APIs. Ensure rejected Promises are
handled.

------------------------------------------------------------------------

## 3. Modules, APIs, and Core Concepts

### 26. What is a module in Node.js?

A module is a reusable unit of code. Node.js supports built-in modules,
local modules, and third-party packages.

### 27. What is the difference between `require()` and `import`?

`require()` is CommonJS and generally loads modules synchronously.
`import` is ES Module syntax and supports static analysis and
asynchronous module loading semantics.

### 28. What is middleware?

Middleware is a function in a request-processing pipeline. In Express,
it can inspect or modify the request and response, end the response, or
pass control using `next()`.

### 29. What is the difference between `app.use()` and `app.get()` in Express?

`app.use()` mounts middleware, often for multiple HTTP methods.
`app.get()` registers a handler for GET requests on a route.

### 30. What is the difference between PUT and PATCH?

PUT conventionally replaces a resource representation, while PATCH
applies a partial modification. Actual behavior depends on the API
contract.

### 31. What is the difference between authentication and authorization?

Authentication verifies who a user is. Authorization determines what
that user is allowed to do.

### 32. What is JWT?

JSON Web Token is a compact token format used to carry signed claims. A
signed JWT is not automatically encrypted; do not put secrets in its
payload.

### 33. How should passwords be stored?

Never store plaintext passwords. Use a password-hashing algorithm
designed for passwords, such as Argon2id or bcrypt, with appropriate
parameters and unique salts.

### 34. What is CORS?

Cross-Origin Resource Sharing is a browser-enforced mechanism that
controls whether web pages from one origin can access resources from
another origin. It is not an authentication mechanism.

### 35. What is rate limiting?

Restricting the number of requests a client can make in a time window.
It helps reduce abuse and protect service capacity. Distributed
deployments generally need a shared store or gateway-level enforcement.

------------------------------------------------------------------------

## 4. Buffers, Streams, and EventEmitter

### 36. What is a Buffer?

A Buffer represents a sequence of bytes. It is used when working with
binary data such as files, network packets, and streams.

``` js
const buffer = Buffer.from('Hello');
console.log(buffer);
console.log(buffer.toString());
```

### 37. What is a Stream?

A stream processes data incrementally rather than requiring the entire
dataset to be loaded into memory at once.

### 38. What are the four types of streams?

-   Readable: Data can be read from it.
-   Writable: Data can be written to it.
-   Duplex: Supports reading and writing independently.
-   Transform: A Duplex stream that transforms data as it passes
    through.

### 39. What is `highWaterMark`?

It is a buffering threshold used by streams. It is not a strict maximum
memory limit. For a byte-mode file ReadStream, it commonly determines
the size of each read chunk.

### 40. What is backpressure?

Backpressure is the mechanism that prevents a faster producer from
overwhelming a slower consumer. With a Writable stream, `write()`
returning `false` means the producer should wait for `drain` before
writing more.

### 41. What does `pipe()` do?

It connects a readable stream to a writable stream and manages flow
control/backpressure.

``` js
const fs = require('node:fs');

fs.createReadStream('input.txt')
  .pipe(fs.createWriteStream('output.txt'));
```

### 42. What are important Readable stream events?

-   `data`: A chunk is available in flowing mode.
-   `end`: No more data is available.
-   `error`: An error occurred.
-   `close`: The stream or underlying resource closed.
-   `readable`: Data can be read using `.read()`.

### 43. What is a Transform stream?

A Transform stream receives input, processes it, and makes transformed
output available to its readable side. Examples include compression,
encryption, and parsing.

### 44. What is EventEmitter?

`EventEmitter` is a Node.js class for registering listeners and emitting
named events within a process.

``` js
const { EventEmitter } = require('node:events');
const emitter = new EventEmitter();

emitter.on('userCreated', user => {
  console.log(user.id);
});

emitter.emit('userCreated', { id: 101 });
```

### 45. Difference between `on()` and `once()`?

`on()` registers a listener that remains active until removed. `once()`
automatically removes its listener after the first invocation.

### 46. Is EventEmitter synchronous?

Yes. Listeners are called synchronously in registration order by
default. A listener can schedule asynchronous work, but `emit()` itself
does not wait for that work.

### 47. Does EventEmitter store emitted events?

No. It does not maintain an event history or durable queue. It invokes
the currently registered listeners.

### 48. What causes EventEmitter memory leaks?

Common causes include repeatedly registering listeners without removing
them, listeners retaining large objects through closures, and long-lived
emitters holding references to short-lived request data.

### 49. What is the difference between `end`, `finish`, and `close` in streams?

-   `end`: Readable stream has no more data.
-   `finish`: Writable stream has completed writing after `.end()`.
-   `close`: Stream or its underlying resource has closed.

------------------------------------------------------------------------

## 5. Child Processes and Worker Threads

### 50. What is a child process?

A child process is a separate operating-system process created by a
Node.js process. It has its own memory space and can communicate with
its parent using IPC or standard streams.

### 51. What are `spawn()`, `exec()`, `execFile()`, and `fork()`?

-   `spawn()`: Starts a command and streams its standard I/O; useful for
    large output.
-   `exec()`: Runs a command through a shell and buffers output up to a
    configured limit.
-   `execFile()`: Runs an executable directly without a shell by
    default.
-   `fork()`: Starts another Node.js process with an IPC channel.

### 52. What is IPC?

Inter-Process Communication. Node.js child processes can exchange
messages with their parent through an IPC channel, for example using
`child.send()` and the child's `process.on('message')`.

### 53. What are Worker Threads?

Worker Threads allow JavaScript to run in parallel on separate threads
within one Node.js process. They are useful for CPU-intensive JavaScript
tasks.

### 54. Child Process vs Worker Threads?

Child processes provide process-level isolation and separate memory
spaces. Worker Threads have lower process-management overhead and can
share memory explicitly using mechanisms such as `SharedArrayBuffer`.

### 55. When should you use Worker Threads?

For CPU-intensive tasks such as complex calculations, parsing,
compression implemented in JavaScript, or image processing. For ordinary
asynchronous I/O, Node.js APIs are usually preferable.

### 56. Should you create a child process for every request?

Usually not. Process creation has overhead. Use a bounded worker pool or
a job-processing system for sustained workloads.

------------------------------------------------------------------------

## 6. Memory Management and Performance

### 57. How does Node.js manage memory?

JavaScript objects are primarily managed by V8's garbage collector.
Node.js processes also use native memory for Buffers, libraries, and
other resources.

### 58. What is garbage collection?

Garbage collection reclaims memory occupied by objects that are no
longer reachable. It does not guarantee immediate memory release.

### 59. What is a memory leak?

A memory leak occurs when an application unintentionally retains
references to objects that are no longer needed, preventing garbage
collection.

### 60. How do you identify a memory leak?

Monitor RSS and heap metrics, compare heap snapshots over time, inspect
retaining paths, and reproduce the workload. Tools include the Node.js
inspector, Chrome DevTools, and heap profiling tools.

### 61. What is the difference between `heapUsed`, `heapTotal`, and `rss`?

-   `heapUsed`: V8 heap currently used.
-   `heapTotal`: V8 heap allocated.
-   `rss`: Total resident memory used by the process, including
    JavaScript and native allocations.

### 62. How do you improve Node.js performance?

Profile before optimizing. Reduce unnecessary work, avoid blocking the
event loop, use efficient database queries, cache carefully, stream
large data, apply backpressure, and scale using measured bottlenecks.

### 63. What blocks the event loop?

Long synchronous JavaScript operations, CPU-heavy loops, synchronous
filesystem APIs, large synchronous JSON parsing/stringification, and
expensive callbacks can block the event loop.

### 64. Why should synchronous APIs be avoided in request handlers?

They block the JavaScript thread while running, delaying other requests
and callbacks in that process.

### 65. What is clustering?

The cluster module can create multiple Node.js processes that share a
server port. Each process has its own event loop and memory. A process
manager or container orchestration platform is another common deployment
approach.

------------------------------------------------------------------------

## 7. Databases, Caching, and Distributed Systems

### 66. How do you connect Node.js to a database?

Use a maintained database driver or ORM, configure connection pooling,
load credentials securely, and handle connection errors and shutdown.

### 67. What is connection pooling?

A pool reuses a bounded set of database connections instead of opening a
new connection for every query. Pool size should be tuned against
database capacity and application instance count.

### 68. What is Redis used for?

Redis is an in-memory data store often used for caching, rate limiting,
distributed coordination, session storage, and queues.

### 69. What is caching?

Caching stores frequently used data in a faster layer to reduce latency
and load on the underlying system. Define expiration and invalidation
strategies.

### 70. What is a message queue?

A message queue allows producers to send work or events to consumers
asynchronously. It can buffer workloads and decouple services.

### 71. EventEmitter vs Kafka?

EventEmitter is in-process and non-durable. Kafka is a distributed
event-streaming platform with persistence, consumer groups, and replay
capabilities.

### 72. What is idempotency?

An operation is idempotent when repeating it with the same input does
not create additional unintended effects. Idempotency keys are commonly
used to protect payment and booking APIs from duplicate submissions.

### 73. What is a retry mechanism?

A retry attempts a failed operation again. Use bounded retries,
exponential backoff, jitter, and idempotency where appropriate. Do not
retry every error blindly.

### 74. What is a circuit breaker?

A resilience pattern that temporarily stops calls to a failing
dependency, allowing it to recover and preventing cascading failures.
Common states are closed, open, and half-open.

### 75. What is eventual consistency?

A distributed system consistency model in which replicas may temporarily
differ but are expected to converge if no new updates occur.

------------------------------------------------------------------------

## 8. Security and Production Readiness

### 76. How do you secure a Node.js API?

Validate inputs, authenticate and authorize requests, use TLS, apply
rate limits, set secure headers, protect secrets, keep dependencies
updated, and avoid exposing stack traces or sensitive data.

### 77. What is SQL injection and how do you prevent it?

SQL injection occurs when untrusted input changes the meaning of a SQL
query. Use parameterized queries or safe ORM APIs; do not build SQL by
concatenating user input.

### 78. What is NoSQL injection?

An injection attack that manipulates query structures in a NoSQL
database. Validate input types and allowlisted fields, and avoid passing
arbitrary user-controlled objects directly into queries.

### 79. How should environment variables be managed?

Use environment variables or a secrets manager for deployment-specific
configuration. Never commit real credentials to source control. Validate
required configuration at startup.

### 80. How do you handle graceful shutdown?

Stop accepting new traffic, finish or reject in-flight work within a
deadline, close database and message-broker connections, and then exit.
Also handle termination signals such as `SIGTERM`.

### 81. What is process-level error handling?

Node.js provides process events such as `uncaughtException` and
`unhandledRejection`. Log and monitor failures. After an uncaught
exception, the process may be in an undefined state; perform controlled
shutdown rather than assuming it is safe to continue.

### 82. What is a health check?

An endpoint or probe that reports whether an application is alive and/or
ready to receive traffic. Liveness and readiness checks should have
distinct purposes.

### 83. How do you log effectively in production?

Use structured logs with timestamps, severity, request or trace IDs, and
relevant context. Avoid logging passwords, tokens, payment details, or
other sensitive data.

------------------------------------------------------------------------

## 9. Testing and Debugging

### 84. What is unit testing?

Testing a small unit of code in isolation, often with dependencies
mocked or stubbed.

### 85. What is integration testing?

Testing how multiple components work together, such as an API endpoint
with a real test database.

### 86. What is end-to-end testing?

Testing a complete user or system workflow across the application
boundary.

### 87. What are popular Node.js testing tools?

Node.js has a built-in test runner (`node:test`). Other common tools
include Jest, Vitest, and Mocha, with Supertest often used for HTTP
integration tests.

### 88. How do you debug a Node.js application?

Use the built-in inspector with `node --inspect`, breakpoints in an IDE,
structured logs, CPU profiles, and heap snapshots.

### 89. What is mocking?

Replacing a dependency with a controlled test double so a test can focus
on the behavior being tested.

------------------------------------------------------------------------

## 10. Advanced Architecture and Scenario Questions

### 90. How would you design a high-throughput Node.js API?

Start with workload and latency requirements. Keep request handlers
non-blocking, use connection pools, optimize queries, cache where
appropriate, apply rate limits, instrument the service, and scale
horizontally based on measurements.

### 91. How would you handle millions of concurrent connections?

Use asynchronous I/O, keep per-connection memory low, apply
backpressure, tune operating-system and load-balancer limits, and
distribute connections across multiple instances. Validate capacity with
load tests.

### 92. How do you prevent duplicate payment processing?

Use a client-provided idempotency key, persist its state with a
uniqueness constraint, make state transitions transactional where
possible, and reconcile with the payment provider. Do not rely only on
in-memory checks.

### 93. How do you handle a slow downstream service?

Set timeouts, bound concurrency, use retries only where safe, apply a
circuit breaker, and consider asynchronous processing for work that does
not need to complete during the request.

### 94. How would you process a very large file?

Use streams instead of loading the entire file into memory. Pipe through
Transform streams as needed and ensure errors and backpressure are
handled.

### 95. How do you prevent one CPU-heavy task from affecting all API requests?

Move CPU-heavy work to a Worker Thread pool or separate worker service.
Use bounded concurrency and monitor queue depth and execution time.

### 96. How would you design background jobs?

Persist jobs in a queue, process them with bounded workers, make
handlers idempotent, configure retries and dead-letter handling, and
monitor failures and queue age.

### 97. How do you trace a request across microservices?

Propagate a correlation or trace ID across service boundaries and use
distributed tracing instrumentation, such as OpenTelemetry.

### 98. What is the outbox pattern?

The outbox pattern stores a business database update and an event record
in the same database transaction. A separate publisher sends the event
to a broker, reducing the risk of a database update succeeding while
event publication fails.

### 99. What is the difference between horizontal and vertical scaling?

Vertical scaling adds resources to one machine. Horizontal scaling adds
more application instances or machines.

### 100. What metrics should you monitor in production?

Request rate, error rate, latency percentiles, CPU, memory/RSS,
event-loop delay, garbage collection, database pool saturation, queue
depth, and downstream dependency latency.

------------------------------------------------------------------------

## 11. Quick-Fire Revision

  Concept                Remember
  ---------------------- ----------------------------------------------------------
  Node.js                JavaScript runtime
  V8                     JavaScript engine
  libuv                  Event loop and async I/O support
  Event loop             Coordinates callbacks and asynchronous work
  `process.nextTick()`   Special next-tick callback queue
  Promise microtask      Promise reaction scheduling
  Buffer                 Binary data
  Stream                 Incremental data processing
  `highWaterMark`        Buffering threshold
  Backpressure           Slows producer to match consumer
  EventEmitter           In-process event/listener pattern
  Transform              Duplex stream that modifies data
  Child process          Separate OS process
  Worker Thread          Parallel JavaScript execution
  Cluster                Multiple Node.js processes
  JWT                    Signed token format; payload isn't necessarily encrypted
  Redis                  In-memory data store
  Kafka                  Distributed event streaming
  Idempotency            Safe repeated operation
  Circuit breaker        Limits calls to failing dependencies
  Graceful shutdown      Stop safely and release resources

------------------------------------------------------------------------

## 12. Hands-on Coding Questions

Practice implementing these without looking at solutions:

1.  Read a file using `fs.createReadStream()`.
2.  Copy a file using `pipe()`.
3.  Copy a file chunk by chunk using `data`, `write()`, `pause()`, and
    `drain`.
4.  Convert a file to uppercase using a Transform stream.
5.  Compress a file using `zlib.createGzip()`.
6.  Build a custom EventEmitter with `on()`, `once()`, and `off()`.
7.  Create a child process using `fork()` and exchange messages.
8.  Execute CPU-heavy work using Worker Threads.
9.  Build Express middleware for request logging and error handling.
10. Implement an API with validation, pagination, and rate limiting.
11. Implement a retry function with exponential backoff and jitter.
12. Implement an idempotent payment endpoint.
13. Build a bounded-concurrency background worker.
14. Add graceful shutdown for HTTP and database connections.
15. Profile a memory leak using heap snapshots.

------------------------------------------------------------------------

## 13. Recommended Preparation Order

### Beginner

-   Node.js architecture and V8
-   CommonJS vs ES Modules
-   npm and package management
-   Callbacks, Promises, async/await
-   Event loop and timers

### Intermediate

-   Express middleware and error handling
-   Buffers and Streams
-   EventEmitter
-   Child Processes and Worker Threads
-   Authentication, JWT, and CORS
-   Database pooling and Redis

### Advanced

-   Event-loop performance and memory profiling
-   Backpressure and stream pipelines
-   Clustering and worker pools
-   Kafka and distributed messaging
-   Idempotency and retry strategies
-   Circuit breakers and graceful shutdown
-   Observability and distributed tracing
-   System design and production debugging

**Preparation tip:** Do not just memorize definitions. For every topic,
be able to explain what problem it solves, how it works internally, when
to use it, and what can go wrong in production.
