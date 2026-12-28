import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
  AlertTriangle,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Honeypot field (must remain empty for humans)
};

const REQUEST_TIMEOUT_MS = 25000;

export default function Contact() {
  const { contact } = portfolioConfig;
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const warmedRef = useRef(false);

  // Silently wake up the backend instance when the user opens the portfolio
  useEffect(() => {
    if (warmedRef.current) return;
    warmedRef.current = true;
    fetch('/api/health', { method: 'GET' }).catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });
    setFieldErrors({});

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');
      const data = isJson ? await response.json() : null;

      if (!response.ok || !data?.success) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }

        let errorMessage =
          data?.error || 'Unable to send your message right now. Please try again shortly.';

        if (!isJson && (response.status === 502 || response.status === 504)) {
          errorMessage =
            'The backend server took too long to respond or is waking up. Please try again in a few seconds.';
        } else if (response.status === 429 && !data?.error) {
          errorMessage = 'Too many contact requests. Please wait a few minutes before retrying.';
        }

        setStatus({
          type: 'error',
          message: errorMessage,
        });
        return;
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: data.message || 'Your message has been delivered to my inbox.',
      });
    } catch (err) {
      const isAbort = err?.name === 'AbortError';
      setStatus({
        type: 'error',
        message: isAbort
          ? 'The request timed out while waiting for the backend server. Please try again in a few seconds.'
          : 'Could not reach the backend server. Please check your internet connection or reach out via LinkedIn.',
      });
    } finally {
      clearTimeout(timeoutId);
      isSubmittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[var(--accent)] uppercase">
              07 // Get in Touch
            </p>
            <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[var(--text-heading)] uppercase sm:text-3xl">
              Contact &amp; Inquiries
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={60}>
              <div className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-[var(--text-body)]">
                  I am open to software engineering internships, full-stack web development roles,
                  and meaningful technical collaborations. Messages sent through this form are
                  validated on the server and forwarded directly to my Gmail inbox.
                </p>

                <div className="mt-7 space-y-4 border-t border-[var(--border-subtle)] pt-6">
                  {/* Direct Email */}
                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                        Direct Email
                      </p>
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="mt-0.5 block break-all text-sm text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        <p className="font-mono-tech mt-0.5 text-xs text-[var(--text-secondary)]">
                          Available via contact form, LinkedIn, or GitHub
                        </p>
                      )}
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="flex items-start gap-3.5">
                    <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                        LinkedIn
                      </p>
                      <a
                        href={contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        linkedin.com/in/srajal-soni-715952346
                      </a>
                    </div>
                  </div>

                  {/* GitHub */}
                  <div className="flex items-start gap-3.5">
                    <Github className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                        GitHub
                      </p>
                      <a
                        href={contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        github.com/srajalsoni2010-cmyk
                      </a>
                    </div>
                  </div>

                  {/* Resume Shortcut */}
                  <div className="flex items-start gap-3.5">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                        Resume
                      </p>
                      <Link
                        to="/resume"
                        className="mt-0.5 inline-block text-sm text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        Preview &amp; Download PDF →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-busy={submitting}
                className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-6 sm:p-8"
              >
                {/* Honeypot anti-spam field — visually & semantically hidden from real users */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tech mb-2 block text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      disabled={submitting}
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full border border-[var(--border-card)] bg-[var(--bg-inset)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none disabled:opacity-60"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-red-500">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech mb-2 block text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      disabled={submitting}
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full border border-[var(--border-card)] bg-[var(--bg-inset)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none disabled:opacity-60"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-red-500">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="font-mono-tech mb-2 block text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    disabled={submitting}
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity, collaboration, or inquiry"
                    className="w-full border border-[var(--border-card)] bg-[var(--bg-inset)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none disabled:opacity-60"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1.5 text-xs text-red-500">{fieldErrors.subject}</p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech mb-2 block text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    disabled={submitting}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full resize-y border border-[var(--border-card)] bg-[var(--bg-inset)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none disabled:opacity-60"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-red-500">{fieldErrors.message}</p>
                  )}
                </div>

                {/* Status Feedback */}
                {status.type !== 'idle' && (
                  <div
                    role="status"
                    style={
                      status.type === 'success'
                        ? {
                            backgroundColor: 'var(--status-success-bg)',
                            borderColor: 'var(--status-success-border)',
                            color: 'var(--status-success-text)',
                          }
                        : {
                            backgroundColor: 'var(--status-error-bg)',
                            borderColor: 'var(--status-error-border)',
                            color: 'var(--status-error-text)',
                          }
                    }
                    className="mt-5 flex items-start gap-2.5 border p-3.5 text-xs leading-relaxed"
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {submitting
                      ? 'Delivering message to backend...'
                      : 'Protected by rate limiting & validation'}
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 border border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[var(--btn-primary-text)] uppercase transition-colors hover:border-[var(--btn-primary-hover-bg)] hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
