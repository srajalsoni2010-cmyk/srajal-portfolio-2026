import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import helmet from 'helmet';
import { connectDatabase } from './config/db.js';
import contactRoutes from './routes/contactRoutes.js';
import healthRoutes from './routes/healthRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load server/.env first, fallback to root .env if present
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const app = express();
const PORT = Number(process.env.PORT || 5000);

// Trust proxy when deployed behind Render/Railway/Vercel/Nginx for accurate rate limiting
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  '/api',
  cors((req, callback) => {
    const rawOrigin = req.header('Origin');
    const origin = rawOrigin ? rawOrigin.replace(/\/+$/, '') : '';
    const host = req.get('host');
    const sameOrigin = host ? `${req.protocol}://${host}` : '';

    if (!origin || origin === sameOrigin || allowedOrigins.includes(origin)) {
      return callback(null, { origin: true });
    }
    const corsError = new Error('Origin not allowed by CORS');
    corsError.status = 403;
    return callback(corsError);
  })
);

app.use(express.json({ limit: '16kb' }));

app.use('/api/health', healthRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api', (_req, res) => {
  res.status(404).json({ success: false, error: 'API endpoint not found.' });
});

// Serve built React frontend in production if client/dist exists
const clientDistPath = path.resolve(__dirname, '../../client/dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
} else {
  app.get('/', (_req, res) => {
    res.json({
      ok: true,
      service: 'srajal-soni-portfolio-api',
      health: '/api/health',
    });
  });
}

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('[Server Error]', err.message);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error',
  });
});

async function startServer() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`[Server] Portfolio API running on http://localhost:${PORT}`);
  });
}

startServer();
