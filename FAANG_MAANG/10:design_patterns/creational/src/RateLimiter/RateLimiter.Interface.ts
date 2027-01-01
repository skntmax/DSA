export interface RateLimiterStrategy {
  consume(tokens?: number): RateLimitResult;
}

export interface RateLimitResult {
  allowed: boolean;
  remainingTokens: number;
  retryAfterMs: number;
}
