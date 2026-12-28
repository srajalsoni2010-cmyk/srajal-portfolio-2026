import crypto from 'crypto';
import express from 'express';
import { getDatabaseStatus } from '../config/db.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { sendContactEmail } from '../services/emailService.js';
import { validateContactPayload } from '../utils/validation.js';

const router = express.Router();

function hashIp(ip = '') {
  if (!ip) return '';
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

router.post('/', contactRateLimiter, async (req, res) => {
  const validation = validateContactPayload(req.body);

  if (validation.isSpam) {
    return res.status(400).json({
      success: false,
      error: 'Unable to process submission.',
    });
  }

  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      error: 'Please check the form fields and try again.',
      fieldErrors: validation.errors,
    });
  }

  const { name, email, subject, message } = validation.data;

  // Attempt SMTP email delivery
  const emailResult = await sendContactEmail({ name, email, subject, message });

  // Persist to MongoDB if connected
  let savedToDb = false;
  if (getDatabaseStatus()) {
    try {
      await ContactMessage.create({
        name,
        email,
        subject,
        message,
        emailDeliveryStatus: emailResult.status,
        emailError: emailResult.error,
        ipHash: hashIp(req.ip),
        userAgent: (req.get('user-agent') || '').slice(0, 250),
      });
      savedToDb = true;
    } catch (dbErr) {
      console.error('[DB] Failed to save contact message:', dbErr.message);
    }
  }

  if (!emailResult.sent) {
    const statusCode = emailResult.status === 'not_configured' ? 503 : 502;
    return res.status(statusCode).json({
      success: false,
      savedToDb,
      emailStatus: emailResult.status,
      error:
        emailResult.status === 'not_configured'
          ? 'Contact email delivery is not configured yet on the server. Please reach out via LinkedIn or GitHub while credentials are being added.'
          : emailResult.error ||
            'Message could not be delivered via email right now. Please try again later or connect via LinkedIn.',
    });
  }

  return res.status(201).json({
    success: true,
    savedToDb,
    emailStatus: 'sent',
    message: 'Thank you. Your message has been sent directly to my inbox.',
  });
});

export default router;
