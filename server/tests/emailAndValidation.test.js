import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getActiveEmailProvider,
  isBrevoConfigured,
  isEmailConfigured,
  isHttpsEmailConfigured,
  isResendConfigured,
  isSmtpConfigured,
  sendContactEmail,
} from '../src/services/emailService.js';
import { validateContactPayload } from '../src/utils/validation.js';

const ENV_KEYS = [
  'SMTP_HOST',
  'SMTP_USER',
  'SMTP_PASS',
  'CONTACT_RECEIVER_EMAIL',
  'RESEND_API_KEY',
  'RESEND_FROM_EMAIL',
  'BREVO_API_KEY',
  'BREVO_SENDER_EMAIL',
  'SMTP_FROM_NAME',
];

function withEnv(overrides, fn) {
  const backup = {};
  for (const k of ENV_KEYS) {
    backup[k] = process.env[k];
    delete process.env[k];
  }
  Object.assign(process.env, overrides);
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      for (const k of ENV_KEYS) {
        if (backup[k] === undefined) delete process.env[k];
        else process.env[k] = backup[k];
      }
    });
}

test('validateContactPayload rejects honeypot and invalid inputs cleanly', () => {
  const bot = validateContactPayload({
    name: 'Bot',
    email: 'bot@example.com',
    subject: 'Hi',
    message: 'Spam message body here',
    website: 'https://spam.example',
  });
  assert.equal(bot.isSpam, true);

  const invalid = validateContactPayload({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'short',
  });
  assert.equal(invalid.isSpam, false);
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactPayload({
    name: 'Recruiter Name',
    email: 'Recruiter@Company.COM',
    subject: 'Internship Opportunity',
    message: 'Hello Srajal, we would like to schedule an interview.',
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.data.email, 'recruiter@company.com');
});

test('email provider detection handles placeholders and prioritizes Resend > Brevo > SMTP', async () => {
  await withEnv(
    {
      SMTP_HOST: 'smtp.gmail.com',
      SMTP_USER: 'your.email@gmail.com',
      SMTP_PASS: 'your-16-char-app-password',
      CONTACT_RECEIVER_EMAIL: 'your.email@gmail.com',
    },
    () => {
      assert.equal(isSmtpConfigured(), false);
      assert.equal(isEmailConfigured(), false);
      assert.equal(getActiveEmailProvider(), 'none');
    }
  );

  await withEnv(
    {
      SMTP_HOST: 'smtp.gmail.com',
      SMTP_USER: 'dev@example.com',
      SMTP_PASS: 'abcdefghijklmnop',
      CONTACT_RECEIVER_EMAIL: 'dev@example.com',
    },
    () => {
      assert.equal(isSmtpConfigured(), true);
      assert.equal(isHttpsEmailConfigured(), false);
      assert.equal(getActiveEmailProvider(), 'smtp');
    }
  );

  await withEnv(
    {
      SMTP_HOST: 'smtp.gmail.com',
      SMTP_USER: 'dev@example.com',
      SMTP_PASS: 'abcdefghijklmnop',
      CONTACT_RECEIVER_EMAIL: 'dev@example.com',
      RESEND_API_KEY: 're_test_key_placeholder_for_unit_test',
      RESEND_FROM_EMAIL: '   ',
    },
    () => {
      assert.equal(isResendConfigured(), true);
      assert.equal(isHttpsEmailConfigured(), true);
      assert.equal(getActiveEmailProvider(), 'resend');
    }
  );

  await withEnv(
    {
      CONTACT_RECEIVER_EMAIL: 'dev@example.com',
      BREVO_API_KEY: 'xkeysib-test-placeholder',
    },
    () => {
      assert.equal(isBrevoConfigured(), true);
      assert.equal(getActiveEmailProvider(), 'brevo');
    }
  );
});

test('sendContactEmail sends clean Resend HTTPS request and handles 401/timeout errors (mocked fetch)', async () => {
  const originalFetch = globalThis.fetch;
  try {
    let capturedCall = null;
    globalThis.fetch = async (url, options) => {
      capturedCall = { url, options, body: JSON.parse(options.body) };
      return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
    };

    await withEnv(
      {
        CONTACT_RECEIVER_EMAIL: 'owner@example.com',
        RESEND_API_KEY: '  re_dummy_key  ',
        RESEND_FROM_EMAIL: '   ',
      },
      async () => {
        const res = await sendContactEmail({
          name: 'Jane "Dev" <QA>',
          email: 'jane@example.com',
          subject: 'Hello\nWorld',
          message: 'Testing HTTPS email delivery.',
        });
        assert.equal(res.sent, true);
        assert.equal(res.status, 'sent');
        assert.equal(capturedCall.url, 'https://api.resend.com/emails');
        assert.equal(capturedCall.options.headers.Authorization, 'Bearer re_dummy_key');
        assert.equal(capturedCall.body.from, 'Srajal Soni Portfolio <onboarding@resend.dev>');
        assert.equal(capturedCall.body.reply_to, 'Jane Dev QA <jane@example.com>');
        assert.equal(capturedCall.body.subject, '[Portfolio] Hello World');
      }
    );

    globalThis.fetch = async () => new Response('Unauthorized', { status: 401 });
    await withEnv(
      {
        CONTACT_RECEIVER_EMAIL: 'owner@example.com',
        RESEND_API_KEY: 're_bad_key',
      },
      async () => {
        const res = await sendContactEmail({
          name: 'Jane',
          email: 'jane@example.com',
          subject: 'Test Subject',
          message: 'Testing unauthorized response.',
        });
        assert.equal(res.sent, false);
        assert.equal(res.status, 'failed');
        assert.match(res.error, /RESEND_API_KEY/);
      }
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
