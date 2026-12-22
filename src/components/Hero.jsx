import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Hero({ copied, onCopyEmail }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 editorial-grid"
    >
      {/* Ambient aesthetic color washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full opacity-55 blur-3xl sm:h-[26rem] sm:w-[26rem]"
        style={{
          background: 'radial-gradient(circle, var(--plum-soft) 0%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-24 h-80 w-80 rounded-full opacity-60 blur-3xl sm:h-[24rem] sm:w-[24rem]"
        style={{
          background: 'radial-gradient(circle, var(--rose-soft) 0%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full opacity-55 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--sage-soft) 0%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--sage)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--sage)]" />
            </span>
            <span>{profile.availability}</span>
          </div>

          <h1 className="mt-7 font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--ink)] sm:text-6xl lg:text-[4.15rem]">
            Building{' '}
            <span className="italic font-normal text-[var(--plum)]">thoughtful</span>{' '}
            full-stack &amp;{' '}
            <span className="italic font-normal text-[var(--rose)]">AI-powered</span>{' '}
            web experiences.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Hi, I’m <span className="font-semibold text-[var(--ink)]">{profile.name}</span> — an
            entry-level Full Stack Developer based in Pune crafting reliable web applications with{' '}
            <span className="text-[var(--ink)] font-medium">Java, Spring Boot, React.js</span> and{' '}
            <span className="text-[var(--ink)] font-medium">Node.js</span>, enriched with modern AI APIs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--plum)] px-6 py-3 text-sm font-semibold text-[var(--bg)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full surface-card px-5 py-3 text-sm font-medium text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--sage)]" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[var(--ink-muted)]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[var(--rose)]" />
              {profile.location}
            </span>
            <div className="flex items-center gap-3">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={profile.emailHref}
                aria-label="Send Email"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--rose)] hover:text-[var(--rose)]"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right aesthetic monogram / developer studio card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          <div className="relative rounded-[2rem] surface-card p-6 sm:p-7">
            {/* Top window bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--rose)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--plum)] opacity-70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--sage)] opacity-80" />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                portfolio.jsx
              </span>
            </div>

            {/* Aesthetic gradient monogram centerpiece */}
            <div
              className="relative mt-5 flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] p-6 text-center"
              style={{
                background:
                  'linear-gradient(135deg, var(--plum-soft) 0%, var(--bg-alt) 48%, var(--rose-soft) 100%)',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full border border-[var(--plum)] opacity-15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full border border-[var(--rose)] opacity-20"
              />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface)]/85 shadow-sm backdrop-blur">
                <span className="font-editorial text-5xl italic text-[var(--plum)]">
                  {profile.monogram}
                </span>
              </div>
              <p className="relative mt-4 font-editorial text-2xl font-medium text-[var(--ink)]">
                {profile.name}
              </p>
              <p className="relative mt-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                Full Stack · AI &amp; ML Graduate
              </p>
            </div>

            {/* Stack mini list */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[var(--surface-muted)] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Backend
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                  Spring Boot · Node
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--surface-muted)] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Frontend
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                  React · Tailwind
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5 font-mono text-[11px] leading-relaxed text-[var(--ink-secondary)]">
              <span className="text-[var(--plum)]">const</span> focus ={' '}
              <span className="text-[var(--sage)]">
                [&quot;REST APIs&quot;, &quot;Gemini&quot;, &quot;Claude&quot;]
              </span>
              ;
            </div>
          </div>

          {/* Floating accent badges */}
          <div className="animate-float-slow absolute -top-5 -right-3 hidden items-center gap-2 rounded-2xl surface-card px-3.5 py-2 text-xs font-medium text-[var(--ink)] sm:flex">
            <Sparkles className="h-3.5 w-3.5 text-[var(--rose)]" />
            AI API Integrations
          </div>

          <div className="animate-float-slower absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-2xl surface-card px-3.5 py-2 text-xs font-medium text-[var(--ink)] sm:flex">
            <Code2 className="h-3.5 w-3.5 text-[var(--sage)]" />
            CGPA 8.17 / 10
          </div>
        </motion.div>
      </div>
    </section>
  );
}
