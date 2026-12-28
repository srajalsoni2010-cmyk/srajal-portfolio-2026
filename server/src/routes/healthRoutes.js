import express from 'express';
import { getDatabaseStatus } from '../config/db.js';
import {
  getActiveEmailProvider,
  isEmailConfigured,
  isHttpsEmailConfigured,
  isSmtpConfigured,
  verifySmtpTransport,
} from '../services/emailService.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const payload = {
    ok: true,
    service: 'srajal-soni-portfolio-api',
    databaseConnected: getDatabaseStatus(),
    smtpConfigured: isSmtpConfigured(),
    httpsEmailConfigured: isHttpsEmailConfigured(),
    emailReady: isEmailConfigured(),
    activeEmailProvider: getActiveEmailProvider(),
    timestamp: new Date().toISOString(),
  };

  if (req.query.verifyTransport === 'true') {
    payload.smtpTransport = await verifySmtpTransport();
  }

  res.json(payload);
});

export default router;
