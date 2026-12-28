import nodemailer from 'nodemailer';
import { escapeHtml } from '../utils/validation.js';

const SMTP_CONNECTION_TIMEOUT_MS = 8000;
const SMTP_GREETING_TIMEOUT_MS = 8000;
const SMTP_SOCKET_TIMEOUT_MS = 10000;
const HTTPS_TIMEOUT_MS = 10000;

function isPlaceholder(val) {
  if (!val) return true;
  const trimmed = val.trim().toLowerCase();
  return (
    trimmed === '' ||
    trimmed.includes('your.email@gmail.com') ||
    trimmed.includes('your-16-char-app-password') ||
    trimmed.includes('your-resend-api-key') ||
    trimmed.includes('your-brevo-api-key')
  );
}

export function isSmtpConfigured() {
  return (
    !isPlaceholder(process.env.SMTP_HOST) &&
    !isPlaceholder(process.env.SMTP_USER) &&
    !isPlaceholder(process.env.SMTP_PASS) &&
    !isPlaceholder(process.env.CONTACT_RECEIVER_EMAIL)
  );
}

export function isResendConfigured() {
  return (
    !isPlaceholder(process.env.RESEND_API_KEY) &&
    !isPlaceholder(process.env.CONTACT_RECEIVER_EMAIL)
  );
}

export function isBrevoConfigured() {
  return (
    !isPlaceholder(process.env.BREVO_API_KEY) &&
    !isPlaceholder(process.env.CONTACT_RECEIVER_EMAIL)
  );
}

export function isHttpsEmailConfigured() {
  return isResendConfigured() || isBrevoConfigured();
}

export function isEmailConfigured() {
  return isHttpsEmailConfigured() || isSmtpConfigured();
}

export function getActiveEmailProvider() {
  if (isResendConfigured()) return 'resend';
  if (isBrevoConfigured()) return 'brevo';
  if (isSmtpConfigured()) return 'smtp';
  return 'none';
}

function buildSmtpTransport() {
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST?.trim(),
    port,
    secure,
    family: 4,
    connectionTimeout: SMTP_CONNECTION_TIMEOUT_MS,
    greetingTimeout: SMTP_GREETING_TIMEOUT_MS,
    socketTimeout: SMTP_SOCKET_TIMEOUT_MS,
    auth: {
      user: process.env.SMTP_USER?.trim(),
      pass: process.env.SMTP_PASS?.trim(),
    },
  });
}

export async function verifySmtpTransport() {
  if (!isSmtpConfigured()) {
    return { reachable: false, code: 'NOT_CONFIGURED' };
  }

  const transporter = buildSmtpTransport();
  try {
    await transporter.verify();
    return { reachable: true, code: 'OK' };
  } catch (error) {
    return {
      reachable: false,
      code: error?.code || 'SMTP_ERROR',
    };
  } finally {
    transporter.close();
  }
}

function buildEmailContent({ name, email, subject, message }) {
  const cleanSubject = subject.replace(/[\r\n]/g, ' ').trim();
  const textBody = [
    `New Portfolio Contact Message`,
    `-----------------------------`,
    `From: ${name} <${email}>`,
    `Subject: ${cleanSubject}`,
    ``,
    `Message:`,
    message,
    ``,
    `Sent via Srajal Soni Portfolio`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#0b0b0c; color:#f5f2eb; padding:24px; border:1px solid #2b2b2e;">
      <p style="font-size:11px; letter-spacing:0.18em; text-transform:uppercase; color:#c8b89a; margin:0 0 12px;">
        Portfolio Inquiry
      </p>
      <h2 style="margin:0 0 16px; font-weight:500; color:#ffffff;">${escapeHtml(cleanSubject)}</h2>
      <p style="margin:0 0 6px; color:#b3b3b8; font-size:14px;">
        <strong style="color:#f5f2eb;">Name:</strong> ${escapeHtml(name)}
      </p>
      <p style="margin:0 0 20px; color:#b3b3b8; font-size:14px;">
        <strong style="color:#f5f2eb;">Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#c8b89a;">${escapeHtml(email)}</a>
      </p>
      <div style="border-top:1px solid #262629; padding-top:16px; white-space:pre-wrap; line-height:1.6; color:#e5e2db; font-size:14px;">${escapeHtml(message)}</div>
    </div>
  `;

  return { cleanSubject, textBody, htmlBody };
}

async function sendViaResend({ name, email, cleanSubject, textBody, htmlBody }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), HTTPS_TIMEOUT_MS);

  try {
    const safeName = name.replace(/["<>]/g, '').trim() || 'Portfolio Visitor';
    const rawFromName = process.env.SMTP_FROM_NAME || 'Srajal Soni Portfolio';
    const fromName = rawFromName.replace(/["<>]/g, '').trim() || 'Srajal Soni Portfolio';
    const fromAddress = !isPlaceholder(process.env.RESEND_FROM_EMAIL)
      ? process.env.RESEND_FROM_EMAIL.trim()
      : `${fromName} <onboarding@resend.dev>`;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [process.env.CONTACT_RECEIVER_EMAIL.trim()],
        reply_to: `${safeName} <${email}>`,
        subject: `[Portfolio] ${cleanSubject}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      console.error('[Email] Resend HTTP error:', res.status, errText.slice(0, 180));
      const isAuthError = res.status === 401 || res.status === 403;
      return {
        sent: false,
        status: 'failed',
        error: isAuthError
          ? 'Email provider authentication failed. Please check RESEND_API_KEY configuration.'
          : 'Email delivery via HTTPS email service failed. Please try again later.',
      };
    }

    return { sent: true, status: 'sent', error: '' };
  } catch (error) {
    const isAbort = error?.name === 'AbortError';
    console.error('[Email] Resend request error:', error.message);
    return {
      sent: false,
      status: 'failed',
      error: isAbort
        ? 'Email service request timed out. Please try again shortly.'
        : 'Unable to reach HTTPS email service right now. Please try again shortly.',
    };
  } finally {
    clearTimeout(timer);
  }
}

async function sendViaBrevo({ name, email, cleanSubject, textBody, htmlBody }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), HTTPS_TIMEOUT_MS);

  try {
    const safeName = name.replace(/["<>]/g, '').trim() || 'Portfolio Visitor';
    const rawFromName = process.env.SMTP_FROM_NAME || 'Srajal Soni Portfolio';
    const fromName = rawFromName.replace(/["<>]/g, '').trim() || 'Srajal Soni Portfolio';
    const senderEmail = !isPlaceholder(process.env.BREVO_SENDER_EMAIL)
      ? process.env.BREVO_SENDER_EMAIL.trim()
      : !isPlaceholder(process.env.SMTP_USER)
        ? process.env.SMTP_USER.trim()
        : process.env.CONTACT_RECEIVER_EMAIL.trim();

    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'api-key': process.env.BREVO_API_KEY.trim(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: fromName, email: senderEmail },
        to: [{ email: process.env.CONTACT_RECEIVER_EMAIL.trim() }],
        replyTo: { name: safeName, email },
        subject: `[Portfolio] ${cleanSubject}`,
        textContent: textBody,
        htmlContent: htmlBody,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      console.error('[Email] Brevo HTTP error:', res.status, errText.slice(0, 180));
      const isAuthError = res.status === 401 || res.status === 403;
      return {
        sent: false,
        status: 'failed',
        error: isAuthError
          ? 'Email provider authentication failed. Please check BREVO_API_KEY configuration.'
          : 'Email delivery via HTTPS email service failed. Please try again later.',
      };
    }

    return { sent: true, status: 'sent', error: '' };
  } catch (error) {
    const isAbort = error?.name === 'AbortError';
    console.error('[Email] Brevo request error:', error.message);
    return {
      sent: false,
      status: 'failed',
      error: isAbort
        ? 'Email service request timed out. Please try again shortly.'
        : 'Unable to reach HTTPS email service right now. Please try again shortly.',
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function sendContactEmail({ name, email, subject, message }) {
  if (!isEmailConfigured()) {
    return {
      sent: false,
      status: 'not_configured',
      error:
        'Email delivery credentials are not configured on the server. See README.md for setup.',
    };
  }

  const { cleanSubject, textBody, htmlBody } = buildEmailContent({
    name,
    email,
    subject,
    message,
  });

  // Prefer HTTPS email APIs on port 443 when configured (never blocked on cloud free tiers)
  if (isResendConfigured()) {
    return sendViaResend({ name, email, cleanSubject, textBody, htmlBody });
  }

  if (isBrevoConfigured()) {
    return sendViaBrevo({ name, email, cleanSubject, textBody, htmlBody });
  }

  const transporter = buildSmtpTransport();
  const rawFromName = process.env.SMTP_FROM_NAME || 'Srajal Soni Portfolio';
  const fromName = rawFromName.replace(/["<>]/g, '').trim() || 'Srajal Soni Portfolio';
  const receiver = process.env.CONTACT_RECEIVER_EMAIL.trim();

  try {
    await transporter.sendMail({
      from: `"${fromName}" <${process.env.SMTP_USER.trim()}>`,
      to: receiver,
      replyTo: `"${name.replace(/["<>]/g, '').trim()}" <${email}>`,
      subject: `[Portfolio] ${cleanSubject}`,
      text: textBody,
      html: htmlBody,
    });

    return { sent: true, status: 'sent', error: '' };
  } catch (error) {
    console.error('[Email] SMTP send failed:', error.code || error.message);
    const isTimeoutOrBlocked =
      error?.code === 'ETIMEDOUT' ||
      error?.code === 'ESOCKET' ||
      error?.code === 'ECONNREFUSED';

    return {
      sent: false,
      status: 'failed',
      error: isTimeoutOrBlocked
        ? 'SMTP connection timed out. Outbound SMTP ports (465/587) may be restricted on this host — configure an HTTPS email API key or connect via LinkedIn.'
        : 'Failed to deliver email through SMTP server. Please try again later or connect via LinkedIn.',
    };
  } finally {
    transporter.close();
  }
}
