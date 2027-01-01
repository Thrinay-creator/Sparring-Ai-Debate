import { Router } from 'express';
import { feedbackRequestSchema } from '../schemas/feedbackSchema.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { processFeedback } from '../services/feedbackService.js';
import { aiGenerationLimiter } from '../middleware/rateLimiter.js';
import { verifySessionToken } from '../middleware/sessionToken.js';

const router = Router();

router.post('/feedback', verifySessionToken, aiGenerationLimiter, validateRequest(feedbackRequestSchema), async (req, res, next) => {
  try {
    const feedbackResult = await processFeedback(req.body);
    res.json(feedbackResult);
  } catch (err) {
    next(err);
  }
});

export default router;
