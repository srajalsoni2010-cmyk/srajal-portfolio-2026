import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const SMTP_CONNECTION_TIMEOUT_MS = 10000;
const SMTP_GREETING_TIMEOUT_MS = 10000;
const SMTP_SOCKET_TIMEOUT_MS = 15000;

// In-memory rate-limit store reused across warm Fluid Compute invocations
const rateLimitStore = new Map();

function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isPlaceholder(val) {
  if (!val) return true;
  const trimmed = val.trim().toLowerCase();
  return (
    trimmed === '' ||
    trimmed.includes('your.email@gmail.com') ||
    trimmed.includes('your-16-char-app-password')
  );
}

export function isSmtpConfigured() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  return (
    !isPlaceholder(host) &&
    !isPlaceholder(process.env.SMTP_USER) &&
    !isPlaceholder(process.env.SMTP_PASS) &&
    !isPlaceholder(process.env.CONTACT_RECEIVER_EMAIL)
  );
}

export function validateContactPayload(body = {}) {
  const errors = {};

  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return {
      isSpam: true,
      errors: { form: 'Submission rejected by spam protection.' },
      isValid: false,
      data: null,
    };
  }

  const name = sanitizeText(body.name);
  const email = sanitizeText(body.email).toLowerCase();
  const subject = sanitizeText(body.subject);
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address.';
  } else if (email.length > 160) {
    errors.email = 'Email address is too long.';
  }

  if (!subject || subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  } else if (subject.length > 160) {
    errors.subject = 'Subject must be 160 characters or fewer.';
  }

  if (!message || message.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  return {
    isSpam: false,
    errors,
    isValid: Object.keys(errors).length === 0,
    data: { name, email, subject, message },
  };
}

export function isOriginAllowed(request) {
  const rawOrigin = request.headers.get('origin');
  if (!rawOrigin) return { allowed: true, origin: '' };

  const origin = rawOrigin.trim().replace(/\/+$/, '');
  const reqUrl = new URL(request.url);
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || reqUrl.host;
  const proto = request.headers.get('x-forwarded-proto') || reqUrl.protocol.replace(':', '');
  const sameOrigin = host ? `${proto}://${host}`.replace(/\/+$/, '') : '';

  const configuredOrigins = (
    process.env.CLIENT_ORIGIN || 'https://srajal-portfolio-2026.vercel.app,http://localhost:5173'
  )
    .split(',')
    .map((item) => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  const allowed = origin === sameOrigin || configuredOrigins.includes(origin);
  return { allowed, origin };
}

export function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

export function checkRateLimit(ip, now = Date.now()) {
  if (!ip || ip === 'unknown') {
    return { limited: false, remaining: RATE_LIMIT_MAX_REQUESTS };
  }

  // Prune expired buckets to keep memory bounded
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (now - entry.windowStart >= RATE_LIMIT_WINDOW_MS) {
        rateLimitStore.delete(key);
      }
    }
  }

  const entry = rateLimitStore.get(ip);
  if (!entry || now - entry.windowStart >= RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, windowStart: now });
    return { limited: false, remaining: RATE_LIMIT_MAX_REQUESTS - 1 };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - entry.windowStart)) / 1000)
    );
    return { limited: true, remaining: 0, retryAfterSec };
  }

  entry.count += 1;
  return { limited: false, remaining: RATE_LIMIT_MAX_REQUESTS - entry.count };
}

export function resetRateLimitStore() {
  rateLimitStore.clear();
}

export function buildSanitizedEmail({ name, email, subject, message }) {
  const safeName = name.replace(/[\r\n"<>]/g, '').trim() || 'Portfolio Visitor';
  const cleanSubject = subject.replace(/[\r\n]/g, ' ').trim();
  const rawFromName = process.env.SMTP_FROM_NAME || 'Srajal Soni Portfolio';
  const fromName = rawFromName.replace(/[\r\n"<>]/g, '').trim() || 'Srajal Soni Portfolio';

  const textBody = [
    'New Portfolio Contact Message',
    '-----------------------------',
    `From: ${safeName} <${email}>`,
    `Subject: ${cleanSubject}`,
    '',
    'Message:',
    message,
    '',
    'Sent via Srajal Soni Portfolio',
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#0b0b0c; color:#f5f2eb; padding:24px; border:1px solid #2b2b2e;">
      <p style="font-size:11px; letter-spacing:0.18em; text-transform:uppercase; color:#c8b89a; margin:0 0 12px;">
        Portfolio Inquiry
      </p>
      <h2 style="margin:0 0 16px; font-weight:500; color:#ffffff;">${escapeHtml(cleanSubject)}</h2>
      <p style="margin:0 0 6px; color:#b3b3b8; font-size:14px;">
        <strong style="color:#f5f2eb;">Name:</strong> ${escapeHtml(safeName)}
      </p>
      <p style="margin:0 0 20px; color:#b3b3b8; font-size:14px;">
        <strong style="color:#f5f2eb;">Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#c8b89a;">${escapeHtml(email)}</a>
      </p>
      <div style="border-top:1px solid #262629; padding-top:16px; white-space:pre-wrap; line-height:1.6; color:#e5e2db; font-size:14px;">${escapeHtml(message)}</div>
    </div>
  `;

  return {
    safeName,
    fromName,
    cleanSubject,
    textBody,
    htmlBody,
  };
}

function buildCorsHeaders(origin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  };
  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Vary'] = 'Origin';
  }
  return headers;
}

export async function OPTIONS(request) {
  const { allowed, origin } = isOriginAllowed(request);
  if (!allowed) {
    return Response.json(
      { success: false, error: 'Origin not allowed by CORS' },
      { status: 403 }
    );
  }
  return new Response(null, {
    status: 204,
    headers: buildCorsHeaders(origin),
  });
}

export async function POST(request, deps = {}) {
  const { allowed, origin } = isOriginAllowed(request);
  const headers = buildCorsHeaders(origin);

  if (!allowed) {
    return Response.json(
      { success: false, error: 'Origin not allowed by CORS' },
      { status: 403, headers }
    );
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(ip);
  if (rate.limited) {
    return Response.json(
      {
        success: false,
        error: 'Too many contact requests from this IP. Please wait 15 minutes before trying again.',
      },
      {
        status: 429,
        headers: {
          ...headers,
          'Retry-After': String(rate.retryAfterSec),
        },
      }
    );
  }

  let body;
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
      return Response.json(
        { success: false, error: 'Request payload is too large.' },
        { status: 413, headers }
      );
    }
    body = rawText ? JSON.parse(rawText) : {};
  } catch {
    return Response.json(
      { success: false, error: 'Invalid JSON payload.' },
      { status: 400, headers }
    );
  }

  const validation = validateContactPayload(body);

  if (validation.isSpam) {
    return Response.json(
      { success: false, error: 'Unable to process submission.' },
      { status: 400, headers }
    );
  }

  if (!validation.isValid) {
    return Response.json(
      {
        success: false,
        error: 'Please check the form fields and try again.',
        fieldErrors: validation.errors,
      },
      { status: 400, headers }
    );
  }

  if (!isSmtpConfigured()) {
    return Response.json(
      {
        success: false,
        emailStatus: 'not_configured',
        error:
          'Contact email delivery is not configured yet on the server. Please reach out via LinkedIn or GitHub while credentials are being added.',
      },
      { status: 503, headers }
    );
  }

  const { name, email, subject, message } = validation.data;
  const { safeName, fromName, cleanSubject, textBody, htmlBody } = buildSanitizedEmail({
    name,
    email,
    subject,
    message,
  });

  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  const createTransport = deps.createTransport || nodemailer.createTransport;
  const transporter = createTransport({
    host,
    port,
    secure,
    family: 4,
    connectionTimeout: SMTP_CONNECTION_TIMEOUT_MS,
    greetingTimeout: SMTP_GREETING_TIMEOUT_MS,
    socketTimeout: SMTP_SOCKET_TIMEOUT_MS,
    auth: {
      user: process.env.SMTP_USER.trim(),
      pass: process.env.SMTP_PASS.trim(),
    },
  });

  try {
    await transporter.sendMail({
      from: `"${fromName}" <${process.env.SMTP_USER.trim()}>`,
      to: process.env.CONTACT_RECEIVER_EMAIL.trim(),
      replyTo: `"${safeName}" <${email}>`,
      subject: `[Portfolio] ${cleanSubject}`,
      text: textBody,
      html: htmlBody,
    });

    return Response.json(
      {
        success: true,
        emailStatus: 'sent',
        message: 'Thank you. Your message has been sent directly to my inbox.',
      },
      { status: 201, headers }
    );
  } catch (error) {
    console.error('[Vercel Contact Function] SMTP error:', error?.code || error?.message);
    return Response.json(
      {
        success: false,
        emailStatus: 'failed',
        error: 'Message could not be delivered via email right now. Please try again later or connect via LinkedIn.',
      },
      { status: 502, headers }
    );
  } finally {
    if (typeof transporter.close === 'function') {
      transporter.close();
    }
  }
}
