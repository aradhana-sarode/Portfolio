import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { getTone } from '../utils/tones';

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--plum)]">
              01 · About Me
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Blending clean{' '}
              <span className="italic font-normal text-[var(--rose)]">engineering</span>{' '}
              with practical AI.
            </h2>
          </motion.div>

          {/* Bento summary + highlight tiles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="grid gap-4 lg:col-span-8"
          >
            <div className="rounded-3xl surface-card p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--plum-soft)] px-3 py-1 text-xs font-medium text-[var(--plum)]">
                <Sparkles className="h-3.5 w-3.5" />
                Professional Summary
              </div>
              <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {profile.summary}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {profile.highlights.map((item) => {
                const tone = getTone(item.tone);
                return (
                  <div
                    key={item.label}
                    className="group rounded-2xl surface-card p-5 transition-transform duration-200 hover:-translate-y-1"
                  >
                    <span
                      className={`inline-block h-2 w-2 rounded-full ${tone.dot}`}
                    />
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {item.label}
                    </p>
                    <p className="mt-1 font-editorial text-xl font-semibold text-[var(--ink)]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
