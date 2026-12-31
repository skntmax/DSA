// ** Rate limiting is a technique used to control how many requests a client can make to a server within a specified time period.

// ** It protects APIs and backend services from:
// - Excessive traffic and accidental request spikes.
// - DDoS and brute-force attempts (although rate limiting alone is not sufficient DDoS protection).
// - Resource exhaustion and database overload.
// - API abuse by individual users or clients.
// - Unfair resource consumption across multiple users.

// example:
// API: POST /api/auth/login

// ** Rate Limit: 5 requests per minute per IP

// Request 1 → Allowed
// Request 2 → Allowed
// Request 3 → Allowed
// Request 4 → Allowed
// Request 5 → Allowed
// Request 6 → Rejected (HTTP 429)

// ***. Rate Limiting Algorithms / Patterns

// 1: Fixed Window Counter
// Counts requests within a fixed time window.

// Example: 100 requests per minute. The counter resets at the beginning of each minute.

// 2. Sliding Window Log
// Stores timestamps of requests and removes timestamps outside the rolling time window.

// Example: Allow 100 requests in any rolling 60-second period.

// 3. Sliding Window Counter
// Combines the current and previous fixed-window counters using a weighted calculation.

// Provides smoother limits with less storage than a request log.

// 4. Token Bucket
// Tokens are added to a bucket at a fixed rate. Each request consumes one or more tokens.

// Allows controlled bursts while maintaining an average request rate.

// 5. Leaky Bucket
// Requests enter a queue and are processed at a fixed rate.

// Smooths traffic and prevents sudden request bursts from overwhelming downstream services.

// 6 *** Practical rate-limiting strategies
// Rate limiting does not have to be applied only by IP address. You can apply it at different levels.
// Strategy	Example
// IP-based	100 requests/minute/IP
// User-based	200 requests/minute/user
// API-key-based	1,000 requests/minute/API key
// Endpoint-based	Login: 5 requests/minute
// Global	10,000 requests/minute/service
// Tenant-based	500 requests/minute/tenant
// Concurrency-based	Maximum 10 concurrent requests/user

// A good production design often combines multiple strategies.

// For example:

// Global limit       : 10,000 requests/minute
// Tenant limit       : 1,000 requests/minute
// User limit         : 200 requests/minute
// Login endpoint     : 5 requests/minute
// OTP endpoint       : 3 requests/minute
