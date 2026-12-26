const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactPayload(body = {}) {
  const errors = {};

  // Honeypot field: legitimate users leave this hidden field empty
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return {
      isSpam: true,
      errors: { form: 'Submission rejected by spam protection.' },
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
