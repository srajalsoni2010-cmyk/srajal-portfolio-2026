import nodemailer from 'nodemailer';
import { escapeHtml } from '../utils/validation.js';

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
  return (
    !isPlaceholder(process.env.SMTP_HOST) &&
    !isPlaceholder(process.env.SMTP_USER) &&
    !isPlaceholder(process.env.SMTP_PASS) &&
    !isPlaceholder(process.env.CONTACT_RECEIVER_EMAIL)
  );
}

export async function sendContactEmail({ name, email, subject, message }) {
  if (!isSmtpConfigured()) {
    return {
      sent: false,
      status: 'not_configured',
      error:
        'SMTP email credentials are not configured in server/.env. See README.md for Gmail App Password setup.',
    };
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const fromName = process.env.SMTP_FROM_NAME || 'Srajal Soni Portfolio';
  const receiver = process.env.CONTACT_RECEIVER_EMAIL;

  const textBody = [
    `New Portfolio Contact Message`,
    `-----------------------------`,
    `From: ${name} <${email}>`,
    `Subject: ${subject}`,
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
      <h2 style="margin:0 0 16px; font-weight:500; color:#ffffff;">${escapeHtml(subject)}</h2>
      <p style="margin:0 0 6px; color:#b3b3b8; font-size:14px;">
        <strong style="color:#f5f2eb;">Name:</strong> ${escapeHtml(name)}
      </p>
      <p style="margin:0 0 20px; color:#b3b3b8; font-size:14px;">
        <strong style="color:#f5f2eb;">Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#c8b89a;">${escapeHtml(email)}</a>
      </p>
      <div style="border-top:1px solid #262629; padding-top:16px; white-space:pre-wrap; line-height:1.6; color:#e5e2db; font-size:14px;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"${fromName}" <${process.env.SMTP_USER}>`,
      to: receiver,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: textBody,
      html: htmlBody,
    });

    return { sent: true, status: 'sent', error: '' };
  } catch (error) {
    console.error('[Email] SMTP send failed:', error.message);
    return {
      sent: false,
      status: 'failed',
      error: 'Failed to deliver email through SMTP server.',
    };
  }
}
