/**
 * Client-side sliding-window rate limiter for authentication actions
 * (login, signup, password reset) to prevent rapid brute-force / spam submissions.
 */

const STORAGE_PREFIX = 'sparring_rl_';

function readBucket(key) {
  try {
    if (typeof sessionStorage !== 'undefined') {
      const raw = sessionStorage.getItem(`${STORAGE_PREFIX}${key}`);
      if (raw) return JSON.parse(raw);
    }
  } catch {}
  return null;
}

function writeBucket(key, bucket) {
  try {
    if (typeof sessionStorage !== 'undefined') {
      if (bucket) {
        sessionStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(bucket));
      } else {
        sessionStorage.removeItem(`${STORAGE_PREFIX}${key}`);
      }
    }
  } catch {}
}

export function createRateLimiter({
  maxAttempts = 5,
  windowMs = 60 * 1000,
  blockDurationMs = 60 * 1000
} = {}) {
  const memoryBuckets = new Map();

  function getBucket(key, now) {
    const stored = memoryBuckets.get(key) || readBucket(key) || { attempts: [], blockedUntil: 0 };
    const activeAttempts = (stored.attempts || []).filter((ts) => now - ts < windowMs);
    const blockedUntil = stored.blockedUntil && stored.blockedUntil > now ? stored.blockedUntil : 0;
    return { attempts: activeAttempts, blockedUntil };
  }

  function saveBucket(key, bucket) {
    memoryBuckets.set(key, bucket);
    writeBucket(key, bucket);
  }

  return {
    check(key, now = Date.now()) {
      const bucket = getBucket(key, now);
      if (bucket.blockedUntil > now) {
        const retryAfterSeconds = Math.ceil((bucket.blockedUntil - now) / 1000);
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds,
          error: `Too many attempts. Please wait ${retryAfterSeconds}s before trying again.`
        };
      }
      return {
        allowed: true,
        remaining: Math.max(0, maxAttempts - bucket.attempts.length),
        retryAfterSeconds: 0,
        error: null
      };
    },

    consume(key, now = Date.now()) {
      const status = this.check(key, now);
      if (!status.allowed) {
        return status;
      }

      const bucket = getBucket(key, now);
      bucket.attempts.push(now);

      if (bucket.attempts.length > maxAttempts) {
        bucket.blockedUntil = now + blockDurationMs;
        saveBucket(key, bucket);
        const retryAfterSeconds = Math.ceil(blockDurationMs / 1000);
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds,
          error: `Too many attempts. Please wait ${retryAfterSeconds}s before trying again.`
        };
      }

      saveBucket(key, bucket);
      return {
        allowed: true,
        remaining: Math.max(0, maxAttempts - bucket.attempts.length),
        retryAfterSeconds: 0,
        error: null
      };
    },

    reset(key) {
      memoryBuckets.delete(key);
      writeBucket(key, null);
    }
  };
}

export const authRateLimiter = createRateLimiter({
  maxAttempts: 5,
  windowMs: 60 * 1000,
  blockDurationMs: 60 * 1000
});
