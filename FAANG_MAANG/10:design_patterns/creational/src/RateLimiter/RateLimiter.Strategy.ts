import { RateLimiterStrategy, RateLimitResult } from "./RateLimiter.Interface";

interface TokenBucketConfig {
  capacity: number;
  refillRate: number; // Tokens per second
}

class TokenBucketStrategy implements RateLimiterStrategy {
  constructor(private readonly config: TokenBucketConfig) {}

  consume(tokens?: number): RateLimitResult {}
}
