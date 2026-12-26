import React, { useState } from 'react';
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

export default function Contact() {
  const { contact } = portfolioConfig;
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });
    setFieldErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus({
          type: 'error',
          message:
            data.error || 'Unable to send your message right now. Please try again shortly.',
        });
        return;
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: data.message || 'Your message has been delivered to my inbox.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Could not reach the backend server. Make sure the Express API server is running.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[#C8B89A] uppercase">
              07 // Get in Touch
            </p>
            <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-3xl">
              Contact &amp; Inquiries
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={60}>
              <div className="border border-[#F5F2EB]/15 bg-[#101012] p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-[#F5F2EB]/85">
                  I am open to software engineering internships, full-stack web development roles,
                  and meaningful technical collaborations. Messages sent through this form are
                  validated on the server and forwarded directly to my Gmail inbox.
                </p>

                <div className="mt-7 space-y-4 border-t border-[#F5F2EB]/10 pt-6">
                  {/* Direct Email */}
                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C8B89A]" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#6B6964] uppercase">
                        Direct Email
                      </p>
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="mt-0.5 block break-all text-sm text-[#F5F2EB] transition-colors hover:text-[#C8B89A]"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        <p className="font-mono-tech mt-0.5 text-xs text-[#9A9892]">
                          Available via contact form, LinkedIn, or GitHub
                        </p>
                      )}
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="flex items-start gap-3.5">
                    <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8B89A]" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#6B6964] uppercase">
                        LinkedIn
                      </p>
                      <a
                        href={contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm text-[#F5F2EB] transition-colors hover:text-[#C8B89A]"
                      >
                        linkedin.com/in/srajal-soni-715952346
                      </a>
                    </div>
                  </div>

                  {/* GitHub */}
                  <div className="flex items-start gap-3.5">
                    <Github className="mt-0.5 h-4 w-4 shrink-0 text-[#C8B89A]" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#6B6964] uppercase">
                        GitHub
                      </p>
                      <a
                        href={contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm text-[#F5F2EB] transition-colors hover:text-[#C8B89A]"
                      >
                        github.com/srajalsoni2010-cmyk
                      </a>
                    </div>
                  </div>

                  {/* Resume Shortcut */}
                  <div className="flex items-start gap-3.5">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#C8B89A]" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#6B6964] uppercase">
                        Resume
                      </p>
                      <Link
                        to="/resume"
                        className="mt-0.5 inline-block text-sm text-[#F5F2EB] transition-colors hover:text-[#C8B89A]"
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
                className="border border-[#F5F2EB]/15 bg-[#101012] p-6 sm:p-8"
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
                      className="font-mono-tech mb-2 block text-[11px] tracking-[0.14em] text-[#9A9892] uppercase"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full border border-[#F5F2EB]/15 bg-[#080809] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#6B6964] transition-colors focus:border-[#C8B89A] focus:outline-none"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-red-400">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech mb-2 block text-[11px] tracking-[0.14em] text-[#9A9892] uppercase"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full border border-[#F5F2EB]/15 bg-[#080809] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#6B6964] transition-colors focus:border-[#C8B89A] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="font-mono-tech mb-2 block text-[11px] tracking-[0.14em] text-[#9A9892] uppercase"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity, collaboration, or inquiry"
                    className="w-full border border-[#F5F2EB]/15 bg-[#080809] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#6B6964] transition-colors focus:border-[#C8B89A] focus:outline-none"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.subject}</p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech mb-2 block text-[11px] tracking-[0.14em] text-[#9A9892] uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full resize-y border border-[#F5F2EB]/15 bg-[#080809] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#6B6964] transition-colors focus:border-[#C8B89A] focus:outline-none"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
                  )}
                </div>

                {/* Status Feedback */}
                {status.type !== 'idle' && (
                  <div
                    role="status"
                    className={`mt-5 flex items-start gap-2.5 border p-3.5 text-xs leading-relaxed ${
                      status.type === 'success'
                        ? 'border-emerald-500/35 bg-emerald-950/25 text-emerald-300'
                        : 'border-red-500/35 bg-red-950/25 text-red-300'
                    }`}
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
                  <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#6B6964] uppercase">
                    Protected by rate limiting &amp; validation
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 border border-[#F5F2EB] bg-[#F5F2EB] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#080809] uppercase transition-colors hover:border-[#C8B89A] hover:bg-[#C8B89A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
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
