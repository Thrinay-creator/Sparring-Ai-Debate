import { Router } from 'express';
import { issueSessionToken } from '../middleware/sessionToken.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.get('/session-token', issueSessionToken);

export default router;
