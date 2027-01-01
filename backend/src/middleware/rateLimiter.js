import rateLimit from 'express-rate-limit';

export const apiRateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute window
  max: 30, // Limit each IP to 30 requests per minute across /api
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    code: 'RATE_LIMIT_EXCEEDED',
    message: 'Too many requests sent in a short window. Please wait a moment before trying again.'
  }
});

export const aiGenerationLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute window
  max: 12, // Stricter limit for expensive AI generation endpoints (/debate-turn, /feedback)
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    code: 'AI_RATE_LIMIT_EXCEEDED',
    message: 'Too many AI debate or feedback requests in a short window. Please wait a minute before trying again.'
  }
});

export const ttsRateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute window
  max: 20, // Limit TTS proxy requests per minute
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    code: 'TTS_RATE_LIMIT_EXCEEDED',
    message: 'Too many voice synthesis requests. Please wait a moment before trying again.'
  }
});
