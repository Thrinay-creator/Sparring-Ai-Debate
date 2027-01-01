import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../src/server.js';

describe('Backend Security Hardening Tests', () => {
  it('GET /api/health never leaks env key names or triggers provider calls via diagnostic query params', async () => {
    const res = await request(app)
      .get('/api/health')
      .query({ diagnostic: '1', details: 'true', test_provider: 'mistral', model: 'mistral-small-latest' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
    expect(res.body.detected_key_names).toBeUndefined();
    expect(res.body.providers).toBeUndefined();
    expect(res.body.mistral_test).toBeUndefined();
  });

  it('POST /api/debate-turn rejects unexpected fields (.strict()) and oversized topic/transcript', async () => {
    const extraFieldRes = await request(app)
      .post('/api/debate-turn')
      .send({
        sessionId: 'sess-1',
        topic: 'Should college education be free?',
        userStance: 'FOR',
        aiStance: 'AGAINST',
        difficulty: 'SHARP',
        round: 1,
        transcript: [],
        latestArgument: 'A valid argument that meets the minimum length requirement.',
        unexpectedAdminFlag: true
      });
    expect(extraFieldRes.status).toBe(400);

    const longTopicRes = await request(app)
      .post('/api/debate-turn')
      .send({
        sessionId: 'sess-1',
        topic: 'A'.repeat(301),
        userStance: 'FOR',
        aiStance: 'AGAINST',
        difficulty: 'SHARP',
        round: 1,
        transcript: [],
        latestArgument: 'A valid argument that meets the minimum length requirement.'
      });
    expect(longTopicRes.status).toBe(400);

    const longTranscriptRes = await request(app)
      .post('/api/debate-turn')
      .send({
        sessionId: 'sess-1',
        topic: 'Should college education be free?',
        userStance: 'FOR',
        aiStance: 'AGAINST',
        difficulty: 'SHARP',
        round: 1,
        transcript: [{ role: 'user', content: 'X'.repeat(2501) }],
        latestArgument: 'A valid argument that meets the minimum length requirement.'
      });
    expect(longTranscriptRes.status).toBe(400);
  });

  it('POST /api/feedback rejects unexpected fields (.strict()) and oversized transcript arrays', async () => {
    const extraFieldRes = await request(app)
      .post('/api/feedback')
      .send({
        topic: 'Should college education be free?',
        userStance: 'FOR',
        transcript: [{ role: 'user', content: 'Opening point' }],
        isAdmin: true
      });
    expect(extraFieldRes.status).toBe(400);

    const oversizedArray = Array.from({ length: 15 }, (_, i) => ({
      role: i % 2 === 0 ? 'user' : 'ai',
      content: 'Sample turn content'
    }));
    const oversizedRes = await request(app)
      .post('/api/feedback')
      .send({
        topic: 'Should college education be free?',
        userStance: 'FOR',
        transcript: oversizedArray
      });
    expect(oversizedRes.status).toBe(400);
  });

  it('CORS blocks untrusted third-party .vercel.app origins', async () => {
    const res = await request(app)
      .get('/api/health')
      .set('Origin', 'https://attacker-clone.vercel.app');

    expect(res.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('GET /api/session-token issues a signed token and verifySessionToken rejects missing/tampered tokens', async () => {
    const tokenRes = await request(app).get('/api/session-token');
    expect(tokenRes.status).toBe(200);
    expect(typeof tokenRes.body.token).toBe('string');
    expect(tokenRes.body.expiresAt).toBeGreaterThan(Date.now());

    const missingRes = await request(app)
      .post('/api/debate-turn')
      .set('X-Enforce-Session-Token', 'true')
      .send({});
    expect(missingRes.status).toBe(401);
    expect(missingRes.body.code).toBe('INVALID_SESSION_TOKEN');

    const tamperedRes = await request(app)
      .post('/api/feedback')
      .set('X-Enforce-Session-Token', 'true')
      .set('X-Sparring-Token', `${tokenRes.body.token}tampered`)
      .send({});
    expect(tamperedRes.status).toBe(401);

    // Valid token passes session check and reaches Zod validation (400 for empty body)
    const validRes = await request(app)
      .post('/api/debate-turn')
      .set('X-Enforce-Session-Token', 'true')
      .set('X-Sparring-Token', tokenRes.body.token)
      .send({});
    expect(validRes.status).toBe(400);
    expect(validRes.body.code).toBe('INVALID_REQUEST');
  });
});
