import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedDraft, setPreparedDraft] = useState<FormState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setPreparedDraft({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setForm({ name: '', email: '', message: '' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoHref = preparedDraft
    ? `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `Portfolio Message from ${preparedDraft.name}`
      )}&body=${encodeURIComponent(
        `Name: ${preparedDraft.name}\nEmail: ${preparedDraft.email}\n\n${preparedDraft.message}`
      )}`
    : `mailto:${PERSONAL_INFO.email}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#38B98A] mb-3">07. Contact</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                Let&apos;s connect and build something useful.
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Open to software development collaborations, hackathon teams, and student
                engineering opportunities.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Clickable Mailto Email */}
              <div className="glass-surface rounded-xl p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#38B98A] shrink-0" aria-hidden="true" />
                    <span>Email</span>
                  </p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="mt-1 block text-sm font-medium text-white hover:text-[#38B98A] transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] rounded-sm"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="min-h-[40px] px-3 py-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#38B98A]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Profile */}
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface glass-surface-hover rounded-xl p-4 sm:p-5 flex items-center justify-between gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Github className="w-3.5 h-3.5 text-[#38B98A] shrink-0" aria-hidden="true" />
                    <span>GitHub</span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-white group-hover:text-[#38B98A] transition-colors truncate">
                    github.com/{PERSONAL_INFO.githubHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>

              {/* LinkedIn Profile */}
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface glass-surface-hover rounded-xl p-4 sm:p-5 flex items-center justify-between gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Linkedin className="w-3.5 h-3.5 text-[#38B98A] shrink-0" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-white group-hover:text-[#38B98A] transition-colors truncate">
                    linkedin.com/in/{PERSONAL_INFO.linkedinHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Honest Client-Side Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              {preparedDraft ? (
                <div className="py-4 space-y-5">
                  <div className="w-11 h-11 rounded-xl bg-[#38B98A]/15 border border-[#38B98A]/30 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#38B98A]" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      Email draft ready to send
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      Your message has been formatted for{' '}
                      <span className="text-white font-medium">{PERSONAL_INFO.email}</span>.
                      Because no backend email service is connected on this static site, click{' '}
                      <strong className="text-white font-medium">Open in Email App</strong>{' '}
                      below to send it directly from your mail client.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#101418] border border-white/[0.08] text-xs text-slate-300 space-y-1.5">
                    <p>
                      <span className="text-slate-400">From:</span> {preparedDraft.name} (
                      {preparedDraft.email})
                    </p>
                    <p className="pt-1 text-slate-200 whitespace-pre-wrap">
                      {preparedDraft.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#101418] bg-[#38B98A] hover:bg-[#46c998] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreparedDraft(null)}
                      className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Edit or Write New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Send a Message</h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Compose your message below to open a pre-filled email to{' '}
                      <span className="text-slate-300">{PERSONAL_INFO.email}</span>.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-200 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="w-full min-h-[44px] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#101418] border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#38B98A] focus:ring-1 focus:ring-[#38B98A] transition-colors"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-200 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="w-full min-h-[44px] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#101418] border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#38B98A] focus:ring-1 focus:ring-[#38B98A] transition-colors"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me about your project, opportunity, or question..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="w-full px-4 py-3 text-sm text-white placeholder:text-slate-500 bg-[#101418] border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#38B98A] focus:ring-1 focus:ring-[#38B98A] transition-colors resize-y"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#101418] bg-[#38B98A] hover:bg-[#46c998] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101418]"
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Prepare Email</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
