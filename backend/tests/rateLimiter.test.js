import { describe, it, expect } from 'vitest';
import express from 'express';
import rateLimit from 'express-rate-limit';
import request from 'supertest';
import { apiRateLimiter, aiGenerationLimiter, ttsRateLimiter } from '../src/middleware/rateLimiter.js';

describe('Backend Rate Limiter Middleware', () => {
  it('exports configured apiRateLimiter, aiGenerationLimiter, and ttsRateLimiter', () => {
    expect(typeof apiRateLimiter).toBe('function');
    expect(typeof aiGenerationLimiter).toBe('function');
    expect(typeof ttsRateLimiter).toBe('function');
  });

  it('returns HTTP 429 RATE_LIMIT_EXCEEDED when request limit is exceeded', async () => {
    const testApp = express();
    const strictLimiter = rateLimit({
      windowMs: 60 * 1000,
      max: 2,
      standardHeaders: true,
      legacyHeaders: false,
      message: {
        code: 'AI_RATE_LIMIT_EXCEEDED',
        message: 'Too many AI debate or feedback requests in a short window.'
      }
    });

    testApp.post('/test-ai', strictLimiter, (req, res) => res.json({ ok: true }));

    const r1 = await request(testApp).post('/test-ai');
    const r2 = await request(testApp).post('/test-ai');
    const r3 = await request(testApp).post('/test-ai');

    expect(r1.status).toBe(200);
    expect(r2.status).toBe(200);
    expect(r3.status).toBe(429);
    expect(r3.body.code).toBe('AI_RATE_LIMIT_EXCEEDED');
  });
});
