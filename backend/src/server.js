import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRouter from './routes/health.js';
import debateRouter from './routes/debate.js';
import feedbackRouter from './routes/feedback.js';
import ttsRouter from './routes/tts.js';
import { apiRateLimiter } from './middleware/rateLimiter.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

export const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const isDevOrTest = process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test';
const ALLOWED_ORIGINS = new Set([
  CLIENT_URL,
  'https://sparring-ai-debate.vercel.app',
  ...(process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean)
    : []),
  ...(isDevOrTest
    ? ['http://localhost:5173', 'http://127.0.0.1:5173']
    : [])
]);

// Security headers for API responses
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// CORS configuration (strict origin allowlist — never falls back to wildcard)
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like curl, server-to-server, mobile apps)
    if (!origin) return callback(null, true);
    if (ALLOWED_ORIGINS.has(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS policy does not allow access from ${origin}`));
  },
  credentials: true,
  allowedHeaders: ['Content-Type', 'X-Sparring-Token']
}));

// Body parser with tight payload cap
app.use(express.json({ limit: '100kb' }));

// Rate limiter on /api
app.use('/api', apiRateLimiter);

// API Routes
app.use('/api', healthRouter);
app.use('/api', debateRouter);
app.use('/api', feedbackRouter);
app.use('/api', ttsRouter);

// Global Error Handler
app.use(errorHandler);

// Start server if run directly
if (process.env.NODE_ENV !== 'test' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`[Sparring Backend] Chamber server listening on port ${PORT}`);
    console.log(`[Sparring Backend] Client URL configured as: ${CLIENT_URL}`);
  });
}

export default app;
