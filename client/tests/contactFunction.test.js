import assert from 'node:assert/strict';
import test from 'node:test';
import {
  OPTIONS,
  POST,
  buildSanitizedEmail,
  checkRateLimit,
  resetRateLimitStore,
  validateContactPayload,
} from '../api/contact.js';

const SMTP_KEYS = [
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_SECURE',
  'SMTP_USER',
  'SMTP_PASS',
  'CONTACT_RECEIVER_EMAIL',
  'SMTP_FROM_NAME',
  'CLIENT_ORIGIN',
];

function withEnv(overrides, fn) {
  const backup = {};
  for (const key of SMTP_KEYS) {
    backup[key] = process.env[key];
    delete process.env[key];
  }
  Object.assign(process.env, overrides);
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      for (const key of SMTP_KEYS) {
        if (backup[key] === undefined) delete process.env[key];
        else process.env[key] = backup[key];
      }
    });
}

function makeRequest(body, { origin = 'https://srajal-portfolio-2026.vercel.app', ip = '203.0.113.10', method = 'POST' } = {}) {
  const headers = new Headers({
    'content-type': 'application/json',
    'x-forwarded-for': ip,
  });
  if (origin) headers.set('origin', origin);

  return new Request('https://srajal-portfolio-2026.vercel.app/api/contact', {
    method,
    headers,
    body: method === 'OPTIONS' ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
}

test('validateContactPayload blocks honeypot and validates fields', () => {
  const spam = validateContactPayload({
    name: 'Bot',
    email: 'bot@example.com',
    subject: 'Hi there',
    message: 'Long enough spam message',
    website: 'https://spam.example',
  });
  assert.equal(spam.isSpam, true);

  const invalid = validateContactPayload({});
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);
});

test('buildSanitizedEmail strips header injection characters and escapes HTML', () => {
  const built = buildSanitizedEmail({
    name: 'Alice "Dev"\r\n<script>',
    email: 'alice@example.com',
    subject: 'Hello\nWorld',
    message: '<b>Test</b> message body',
  });
  assert.equal(built.safeName, 'Alice Devscript');
  assert.equal(built.cleanSubject, 'Hello World');
  assert.match(built.htmlBody, /&lt;b&gt;Test&lt;\/b&gt;/);
  assert.doesNotMatch(built.htmlBody, /<b>Test<\/b>/);
});

test('POST enforces CORS, honeypot, rate limiting, and unconfigured SMTP 503', async () => {
  resetRateLimitStore();

  await withEnv({ CLIENT_ORIGIN: 'https://srajal-portfolio-2026.vercel.app' }, async () => {
    const badOriginRes = await POST(makeRequest({}, { origin: 'https://evil.example' }));
    assert.equal(badOriginRes.status, 403);

    const optRes = await OPTIONS(makeRequest(null, { method: 'OPTIONS' }));
    assert.equal(optRes.status, 204);
    assert.equal(optRes.headers.get('access-control-allow-origin'), 'https://srajal-portfolio-2026.vercel.app');

    const spamRes = await POST(
      makeRequest({
        name: 'Bot',
        email: 'bot@example.com',
        subject: 'Spam',
        message: 'Hello spam body',
        website: 'http://spam.test',
      })
    );
    assert.equal(spamRes.status, 400);

    const missingCredsRes = await POST(
      makeRequest({
        name: 'Recruiter',
        email: 'recruiter@example.com',
        subject: 'Interview',
        message: 'We would like to speak with you.',
      })
    );
    assert.equal(missingCredsRes.status, 503);
    const body = await missingCredsRes.json();
    assert.equal(body.emailStatus, 'not_configured');
  });
});

test('rate limiter blocks after 5 requests per IP window', () => {
  resetRateLimitStore();
  const now = 1_700_000_000_000;
  for (let i = 0; i < 5; i++) {
    assert.equal(checkRateLimit('198.51.100.7', now + i).limited, false);
  }
  const blocked = checkRateLimit('198.51.100.7', now + 10);
  assert.equal(blocked.limited, true);
  assert.ok(blocked.retryAfterSec > 0);
});

test('POST delivers sanitized message via mocked Nodemailer transport without sending live mail', async () => {
  resetRateLimitStore();
  let capturedTransportConfig = null;
  let capturedMail = null;
  let closed = false;

  const mockCreateTransport = (cfg) => {
    capturedTransportConfig = cfg;
    return {
      sendMail: async (mail) => {
        capturedMail = mail;
        return { messageId: 'mock-id' };
      },
      close: () => {
        closed = true;
      },
    };
  };

  await withEnv(
    {
      CLIENT_ORIGIN: 'https://srajal-portfolio-2026.vercel.app',
      SMTP_HOST: 'smtp.gmail.com',
      SMTP_PORT: '465',
      SMTP_SECURE: 'true',
      SMTP_USER: 'sender@example.com',
      SMTP_PASS: 'mock-app-password',
      CONTACT_RECEIVER_EMAIL: 'receiver@example.com',
      SMTP_FROM_NAME: 'Srajal Soni Portfolio',
    },
    async () => {
      const res = await POST(
        makeRequest({
          name: 'Jane "Hiring"\nLead',
          email: 'jane@company.com',
          subject: 'Full-Stack\r\nRole',
          message: 'Hi Srajal, let us schedule a technical discussion.',
        }),
        { createTransport: mockCreateTransport }
      );
      assert.equal(res.status, 201);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.equal(data.emailStatus, 'sent');
      assert.equal(capturedTransportConfig.host, 'smtp.gmail.com');
      assert.equal(capturedTransportConfig.port, 465);
      assert.equal(capturedTransportConfig.secure, true);
      assert.equal(capturedMail.to, 'receiver@example.com');
      assert.equal(capturedMail.replyTo, '"Jane Hiring Lead" <jane@company.com>');
      assert.equal(capturedMail.subject, '[Portfolio] Full-Stack Role');
      assert.equal(closed, true);
    }
  );
});
