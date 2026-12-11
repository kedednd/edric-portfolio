import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
  CircleNotch,
  EnvelopeSimple,
  GithubLogo,
  Info,
  LinkedinLogo,
  MapPin,
  WarningCircle,
} from '@phosphor-icons/react';
import { SITE_INFO } from '../data/portfolio';

// Optional: Add a Formspree / Web3Forms endpoint here when ready to enable direct POST submissions.
// Example: const FORM_ENDPOINT = 'https://formspree.io/f/your-form-id';
const FORM_ENDPOINT = null;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validate = () => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Please enter a message.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      if (!FORM_ENDPOINT) {
        // Honest static-portfolio handling when no backend/email service is configured
        await new Promise((resolve) => setTimeout(resolve, 450));
        setSubmitStatus({
          type: 'unconfigured',
          message:
            'No email backend service is configured yet, so this form did not send an email automatically. Configure FORM_ENDPOINT (e.g., Formspree or EmailJS) or send via your email app below.',
          mailtoHref: buildMailtoHref(),
        });
        return;
      }

      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || 'Portfolio Contact',
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setFormData(INITIAL_FORM);
      setSubmitStatus({
        type: 'success',
        message: 'Your message has been sent successfully. Thank you for reaching out!',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Unable to send your message right now. Please try again or reach out directly by email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)]/70 py-12 sm:py-16"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Contact Info */}
          <div className="lg:col-span-4">
            <p className="section-eyebrow">CONTACT ME</p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[28px]">
              Let&apos;s Work Together.
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              Have a project or opportunity? Feel free to reach out!
            </p>

            <div className="mt-5 space-y-2 text-xs text-[var(--text-secondary)]">
              <p className="flex items-center gap-2">
                <EnvelopeSimple
                  size={15}
                  className="shrink-0 text-[var(--text-primary)]"
                />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="truncate hover:text-[var(--text-primary)] hover:underline"
                >
                  {SITE_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin
                  size={15}
                  className="shrink-0 text-[var(--text-primary)]"
                />
                <span>{SITE_INFO.location}</span>
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]"
              >
                <GithubLogo size={18} weight="fill" />
              </a>
              <a
                href={SITE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]"
              >
                <LinkedinLogo size={18} weight="fill" />
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]"
              >
                <EnvelopeSimple size={18} weight="fill" />
              </a>
            </div>
          </div>

          {/* Center Contact Form */}
          <div className="lg:col-span-5">
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name *"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--text-primary)] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      className="mt-1 text-[11px] text-red-600 dark:text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email *"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--text-primary)] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      className="mt-1 text-[11px] text-red-600 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--text-primary)] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message *"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="w-full resize-none rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--text-primary)] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="error-message"
                    className="mt-1 text-[11px] text-red-600 dark:text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Feedback Banner */}
              {submitStatus && (
                <div
                  role="status"
                  className={`rounded-lg border p-3 text-xs leading-relaxed ${
                    submitStatus.type === 'success'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : submitStatus.type === 'error'
                      ? 'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200'
                      : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-100'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {submitStatus.type === 'success' ? (
                      <CheckCircle size={16} className="mt-0.5 shrink-0" />
                    ) : submitStatus.type === 'error' ? (
                      <WarningCircle size={16} className="mt-0.5 shrink-0" />
                    ) : (
                      <Info size={16} className="mt-0.5 shrink-0" />
                    )}
                    <div>
                      <p>{submitStatus.message}</p>
                      {submitStatus.mailtoHref && (
                        <a
                          href={submitStatus.mailtoHref}
                          className="mt-2 inline-flex items-center gap-1 font-semibold underline underline-offset-2"
                        >
                          <span>Open prefilled email in your mail client</span>
                          <ArrowRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary text-xs disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <CircleNotch size={15} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowRight size={15} weight="bold" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Envelope & Paper-Plane Illustration */}
          <div className="flex flex-col items-center text-center lg:col-span-3">
            <div className="flex h-36 w-48 items-center justify-center rounded-full bg-[var(--bg-surface-alt)]/70 p-4">
              <svg
                viewBox="0 0 210 150"
                className="h-auto w-full drop-shadow-sm"
                role="img"
                aria-label="Envelope and paper plane illustration"
              >
                {/* Envelope */}
                <g transform="rotate(-10 96 86)">
                  <rect
                    x="38"
                    y="48"
                    width="116"
                    height="76"
                    rx="8"
                    className="fill-[#E5E0D5] stroke-[#4A4843]"
                    strokeWidth="2"
                  />
                  <path
                    d="M40 50 L96 92 L152 50"
                    className="fill-none stroke-[#4A4843]"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Paper Plane */}
                <g transform="translate(110, 18)">
                  <polygon
                    points="0,34 68,8 28,48"
                    className="fill-[#FAF9F6] stroke-[#4A4843]"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="28,48 68,8 42,56"
                    className="fill-[#D6D2C9] stroke-[#4A4843]"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
            </div>

            <p className="mt-3 max-w-[210px] text-xs leading-relaxed text-[var(--text-secondary)]">
              Available for freelance and full-time opportunities
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}