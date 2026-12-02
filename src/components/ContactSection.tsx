import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { useReveal } from '../hooks/usePortfolioHooks';
import {
  isFormspreeEndpointConfigured,
  MAX_MESSAGE_LENGTH,
  validateContactForm,
  type ContactFormData,
} from '../utils/portfolioLogic';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

type SubmitState =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }
  | { type: 'unconfigured'; message: string };

const INITIAL_FORM: ContactFormData = {
  fullName: '',
  email: '',
  subject: PORTFOLIO_CONFIG.contact.subjects[0] ?? 'Job Opportunity',
  company: '',
  message: '',
};

export const ContactSection: React.FC = () => {
  const { contact, socials, profile } = PORTFOLIO_CONFIG;
  const reveal = useReveal<HTMLDivElement>();

  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormData, string>>
  >({});
  const [submitState, setSubmitState] = useState<SubmitState>({ type: 'idle' });
  const [emailCopied, setEmailCopied] = useState(false);

  const handleFieldChange = (
    field: keyof ContactFormData,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.type !== 'idle' && submitState.type !== 'submitting') {
      setSubmitState({ type: 'idle' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setEmailCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = contact.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setEmailCopied(true);
    }
    window.setTimeout(() => setEmailCopied(false), 2600);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState.type === 'submitting') return;

    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitState({ type: 'idle' });
      return;
    }

    setErrors({});

    // Honest check: never simulate delivery when Formspree endpoint placeholder is unconfigured
    if (!isFormspreeEndpointConfigured(contact.formspreeEndpoint)) {
      setSubmitState({
        type: 'unconfigured',
        message: `Contact form service is not configured yet (replace YOUR_FORM_ID in portfolioConfig.ts with your Formspree ID). In the meantime, you can contact me directly at ${contact.email}.`,
      });
      return;
    }

    setSubmitState({ type: 'submitting' });

    try {
      const response = await fetch(contact.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          _replyto: formData.email.trim(),
          subject: formData.subject.trim(),
          _subject: `[Portfolio · ${formData.subject.trim()}] Message from ${formData.fullName.trim()}`,
          company: formData.company.trim() || 'Not specified',
          message: formData.message.trim(),
          _gotcha: honeypot,
        }),
      });

      if (response.ok) {
        setSubmitState({
          type: 'success',
          message:
            'Message sent successfully! Thank you for reaching out. I will get back to you as soon as possible.',
        });
        setFormData({
          ...INITIAL_FORM,
          subject: contact.subjects[0] ?? 'Job Opportunity',
        });
        setHoneypot('');
      } else {
        setSubmitState({
          type: 'error',
          message: `Unable to send your message. Please try again or contact me directly at ${contact.email}.`,
        });
      }
    } catch {
      setSubmitState({
        type: 'error',
        message: `Unable to send your message. Please try again or contact me directly at ${contact.email}.`,
      });
    }
  };

  const isSubmitting = submitState.type === 'submitting';
  const inputBaseClass =
    'w-full rounded-xl bg-black/78 border border-white/15 px-4 py-3 text-[15px] text-white placeholder:text-[#77777C] transition-colors focus:border-[#EE7F20] focus:outline-none disabled:opacity-60';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-black py-24 sm:py-32 border-t border-[rgba(255,190,140,0.1)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(960px,95vw)] h-64"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(238,127,32,0.12), transparent 74%)',
        }}
      />

      <div
        ref={reveal.ref}
        className={`relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 reveal-block ${
          reveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <p className="text-[13px] font-semibold tracking-[0.18em] text-[#EE7F20] mb-4">
          03 / GET IN TOUCH
        </p>

        <div className="max-w-3xl">
          <h2
            id="contact-heading"
            className="text-[34px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.08] text-white"
          >
            Let&apos;s Build Something Extraordinary.
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#BCBCBE]">
            I&apos;m open to cybersecurity opportunities, technical collaborations, innovative projects and conversations about technology. Let&apos;s connect and create something meaningful.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Three Interactive Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Contact Card 1: Email */}
            <div className="eclipse-card rounded-2xl p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl border border-[rgba(255,190,140,0.2)] bg-black/80 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-white" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium tracking-[0.08em] text-[#9A9AA0]">
                      Email
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-0.5 block text-[15.5px] font-semibold text-white hover:text-[#F7C69B] transition-colors truncate"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
                <a
                  href={`mailto:${contact.email}`}
                  aria-label={`Send email to ${contact.email}`}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/12 text-[#BCBCBE] hover:border-[#F28A2A] hover:text-[#F28A2A] transition-colors shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/8 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,190,140,0.24)] bg-white/[0.04] px-3.5 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:border-[#F28A2A] hover:bg-[#EE7F20]/12 cursor-pointer"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F28A2A]" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#F28A2A]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[12.5px] font-medium text-[#BCBCBE] hover:text-[#F7C69B] transition-colors"
                >
                  Direct Email Link
                </a>
              </div>
            </div>

            {/* Contact Card 2: GitHub */}
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="eclipse-card rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl border border-[rgba(255,190,140,0.2)] bg-black/80 flex items-center justify-center shrink-0">
                  <GitHubIcon className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium tracking-[0.08em] text-[#9A9AA0]">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-[15.5px] font-semibold text-white group-hover:text-[#F7C69B] transition-colors">
                    @akshitroot
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#BCBCBE] group-hover:text-[#F28A2A] transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>

            {/* Contact Card 3: LinkedIn */}
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="eclipse-card rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl border border-[rgba(255,190,140,0.2)] bg-black/80 flex items-center justify-center shrink-0">
                  <LinkedInIcon className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium tracking-[0.08em] text-[#9A9AA0]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-[15.5px] font-semibold text-white group-hover:text-[#F7C69B] transition-colors">
                    {profile.fullName}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#BCBCBE] group-hover:text-[#F28A2A] transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>

            {/* Location & Areas of Interest Summary */}
            <div className="rounded-2xl border border-white/10 bg-[#0A0A0A]/80 p-5 sm:p-6 space-y-3 text-[13.5px]">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#9A9AA0]">Location</span>
                <span className="text-white font-medium text-right">
                  {profile.location}
                </span>
              </div>
              <div className="pt-3 border-t border-white/8">
                <p className="text-[#9A9AA0] mb-1">Areas of Interest</p>
                <p className="text-[#BCBCBE] leading-relaxed">
                  {contact.areasOfInterest}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Formspree Glassmorphism Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[rgba(255,190,140,0.18)] bg-[#0D0C0B]/90 backdrop-blur-xl p-6 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.7)]">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field supported by Formspree */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-[13.5px] font-medium text-[#E4E4E6] mb-2"
                    >
                      Full Name <span className="text-[#EE7F20]">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      disabled={isSubmitting}
                      value={formData.fullName}
                      onChange={(e) =>
                        handleFieldChange('fullName', e.target.value)
                      }
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'contact-full-name-error' : undefined
                      }
                      className={`${inputBaseClass} ${
                        errors.fullName ? 'border-[#F28A2A]' : ''
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="contact-full-name-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-[#F7C69B]"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13.5px] font-medium text-[#E4E4E6] mb-2"
                    >
                      Email Address <span className="text-[#EE7F20]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={isSubmitting}
                      value={formData.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-[#F28A2A]' : ''
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-[#F7C69B]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[13.5px] font-medium text-[#E4E4E6] mb-2"
                    >
                      Subject <span className="text-[#EE7F20]">*</span>
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      disabled={isSubmitting}
                      value={formData.subject}
                      onChange={(e) =>
                        handleFieldChange('subject', e.target.value)
                      }
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      className={`${inputBaseClass} cursor-pointer`}
                    >
                      {contact.subjects.map((subjectOption) => (
                        <option
                          key={subjectOption}
                          value={subjectOption}
                          className="bg-[#0E0E0E] text-white"
                        >
                          {subjectOption}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-[#F7C69B]"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[13.5px] font-medium text-[#E4E4E6] mb-2"
                    >
                      Company / Organization{' '}
                      <span className="text-[#8E8E93] font-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      disabled={isSubmitting}
                      value={formData.company}
                      onChange={(e) =>
                        handleFieldChange('company', e.target.value)
                      }
                      placeholder="Organization or team"
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={
                        errors.company ? 'contact-company-error' : undefined
                      }
                      className={inputBaseClass}
                    />
                    {errors.company && (
                      <p
                        id="contact-company-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-[#F7C69B]"
                      >
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-[13.5px] font-medium text-[#E4E4E6]"
                    >
                      Your Message <span className="text-[#EE7F20]">*</span>
                    </label>
                    <span className="text-[11.5px] font-mono-tech text-[#8E8E93] tabular-nums">
                      {formData.message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={MAX_MESSAGE_LENGTH}
                    disabled={isSubmitting}
                    value={formData.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    placeholder="Share details about your opportunity, collaboration, or inquiry..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`${inputBaseClass} resize-y min-h-[132px] ${
                      errors.message ? 'border-[#F28A2A]' : ''
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] text-[#F7C69B]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-eclipse-primary inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-semibold text-white whitespace-nowrap cursor-pointer w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4 stroke-[2.1]" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="text-[12.5px] text-[#9A9AA0]">
                    {contact.privacyNote}
                  </p>
                </div>
              </form>

              {/* Success Notification */}
              {submitState.type === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-950/30 p-4 sm:p-5 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-[14px] leading-relaxed text-emerald-100">
                    {submitState.message}
                  </p>
                </div>
              )}

              {/* Failure or Unconfigured Formspree Notification */}
              {(submitState.type === 'error' ||
                submitState.type === 'unconfigured') && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="mt-6 rounded-xl border border-[rgba(242,138,42,0.4)] bg-[#1A0F08]/90 p-4 sm:p-5 flex items-start gap-3"
                >
                  <AlertCircle
                    className="w-5 h-5 text-[#F28A2A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[14px] font-medium text-white">
                      {submitState.type === 'unconfigured'
                        ? 'Formspree Endpoint Setup Required'
                        : 'Message Delivery Failed'}
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-[#F7C69B]">
                      {submitState.message}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
