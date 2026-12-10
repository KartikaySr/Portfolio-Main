import { sendApiError } from '../lib/ai.js';
import { createResumeSession, createResumeUploadUrl, ResumeStorageError } from '../lib/resume-storage.js';
import { applyApiSecurityHeaders, enforceRateLimit, enforceSameOrigin } from '../lib/security.js';

export default async function handler(req, res) {
  applyApiSecurityHeaders(res);

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  if (!enforceSameOrigin(req, res)) return;
  if (!enforceRateLimit(req, res, { key: 'resume-upload', max: 6, windowMs: 10 * 60_000 })) return;

  try {
    const sessionToken = createResumeSession();
    const { signedURL } = await createResumeUploadUrl(sessionToken);
    return res.status(200).json({ sessionToken, signedURL });
  } catch (error) {
    if (error instanceof ResumeStorageError) return res.status(error.status).json({ error: error.message });
    return sendApiError(res, error);
  }
}
