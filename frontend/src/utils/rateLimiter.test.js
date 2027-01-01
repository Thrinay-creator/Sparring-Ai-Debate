import { describe, it, expect, beforeEach } from 'vitest';
import { createRateLimiter } from './rateLimiter';

describe('Client Auth Rate Limiter', () => {
  let limiter;

  beforeEach(() => {
    limiter = createRateLimiter({
      maxAttempts: 3,
      windowMs: 60_000,
      blockDurationMs: 30_000
    });
    limiter.reset('login');
    limiter.reset('signup');
  });

  it('allows requests up to maxAttempts', () => {
    const t0 = 1000;
    expect(limiter.consume('login', t0).allowed).toBe(true);
    expect(limiter.consume('login', t0 + 100).allowed).toBe(true);
    expect(limiter.consume('login', t0 + 200).allowed).toBe(true);
  });

  it('blocks requests exceeding maxAttempts and reports retryAfterSeconds', () => {
    const t0 = 1000;
    limiter.consume('signup', t0);
    limiter.consume('signup', t0 + 100);
    limiter.consume('signup', t0 + 200);

    const blocked = limiter.consume('signup', t0 + 300);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBe(30);
    expect(blocked.error).toContain('Too many attempts');
  });

  it('unblocks after blockDurationMs elapses', () => {
    const t0 = 1000;
    limiter.consume('login', t0);
    limiter.consume('login', t0 + 100);
    limiter.consume('login', t0 + 200);
    expect(limiter.consume('login', t0 + 300).allowed).toBe(false);

    const afterCooldown = limiter.check('login', t0 + 300 + 30_001);
    expect(afterCooldown.allowed).toBe(true);
  });

  it('isolates rate limit buckets per action key and supports reset', () => {
    const t0 = 1000;
    limiter.consume('login', t0);
    limiter.consume('login', t0 + 100);
    limiter.consume('login', t0 + 200);
    expect(limiter.consume('login', t0 + 300).allowed).toBe(false);

    // Separate key remains allowed
    expect(limiter.consume('signup', t0 + 300).allowed).toBe(true);

    // Resetting unblocks login immediately
    limiter.reset('login');
    expect(limiter.check('login', t0 + 400).allowed).toBe(true);
  });
});
