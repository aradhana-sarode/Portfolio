import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Contact({ copied, onCopyEmail }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name || 'a visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Aradhana,\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--bg-alt)]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className="relative overflow-hidden rounded-[2.25rem] border border-[var(--border)] p-6 shadow-sm sm:p-10 lg:p-12"
          style={{
            background:
              'linear-gradient(135deg, var(--surface) 0%, var(--plum-soft) 58%, var(--rose-soft) 100%)',
          }}
        >
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left info */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--plum)]">
                06 · Contact
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
                Let’s build something{' '}
                <span className="italic font-normal text-[var(--rose)]">
                  meaningful
                </span>{' '}
                together.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                I’m actively looking for entry-level Full Stack Developer roles,
                exciting collaborations, and opportunities to grow with a great team.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 px-4 py-3 backdrop-blur">
                  <Mail className="h-4 w-4 text-[var(--plum)]" />
                  <a
                    href={profile.emailHref}
                    className="flex-1 truncate text-sm font-medium text-[var(--ink)] hover:text-[var(--plum)]"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--plum-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--plum)] transition-opacity hover:opacity-85"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={profile.phoneHref}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 px-4 py-3 text-sm font-medium text-[var(--ink)] backdrop-blur transition-colors hover:border-[var(--rose)]"
                >
                  <Phone className="h-4 w-4 text-[var(--rose)]" />
                  {profile.phone}
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 px-4 py-3 text-sm text-[var(--ink-secondary)] backdrop-blur">
                  <MapPin className="h-4 w-4 text-[var(--sage)]" />
                  {profile.location}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] border border-[var(--border)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] border border-[var(--border)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </motion.div>

            {/* Right quick message form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-7 lg:col-span-6"
            >
              <h3 className="font-editorial text-2xl font-semibold text-[var(--ink)]">
                Send a message
              </h3>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Opens your email app pre-filled with your note.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Priya Sharma"
                    className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink-muted)] focus:border-[var(--plum)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink-muted)] focus:border-[var(--plum)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the role or project you have in mind..."
                    className="w-full resize-none rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink-muted)] focus:border-[var(--plum)]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--plum)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-92"
                >
                  {sent ? (
                    <>
                      <Check className="h-4 w-4" />
                      Email Draft Ready
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Compose Email
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
