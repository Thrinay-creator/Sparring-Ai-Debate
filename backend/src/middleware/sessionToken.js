import crypto from 'crypto';

const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutes

function getSigningSecret() {
  return process.env.SESSION_SECRET || EPHEMERAL_SECRET;
}

function signPayload(encodedPayload) {
  return crypto
    .createHmac('sha256', getSigningSecret())
    .update(encodedPayload)
    .digest('base64url');
}

export function createSessionToken() {
  const now = Date.now();
  const expiresAt = now + TOKEN_TTL_MS;
  const payload = {
    iat: now,
    exp: expiresAt,
    nonce: crypto.randomBytes(16).toString('hex')
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signPayload(encoded);
  return {
    token: `${encoded}.${sig}`,
    expiresAt
  };
}

export function verifyTokenString(token) {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [encoded, sig] = parts;
  if (!encoded || !sig) return false;

  const expectedSig = signPayload(encoded);
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.exp !== 'number') return false;
    return parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function issueSessionToken(req, res) {
  const { token, expiresAt } = createSessionToken();
  res.json({ token, expiresAt });
}

export function verifySessionToken(req, res, next) {
  const isTestEnv = process.env.NODE_ENV === 'test';
  const forceInTest = req.headers['x-enforce-session-token'] === 'true';

  if (isTestEnv && !forceInTest) {
    return next();
  }

  const token = req.headers['x-sparring-token'];
  if (!verifyTokenString(token)) {
    return res.status(401).json({
      code: 'INVALID_SESSION_TOKEN',
      message: 'Missing or expired session token. Please refresh and try again.'
    });
  }

  next();
}
