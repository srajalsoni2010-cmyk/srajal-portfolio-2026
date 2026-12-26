import express from 'express';
import { getDatabaseStatus } from '../config/db.js';
import { isSmtpConfigured } from '../services/emailService.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'srajal-soni-portfolio-api',
    databaseConnected: getDatabaseStatus(),
    smtpConfigured: isSmtpConfigured(),
    timestamp: new Date().toISOString(),
  });
});

export default router;
