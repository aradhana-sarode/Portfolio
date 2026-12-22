import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/portfolioData';
import { getTone } from '../utils/tones';

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Education Column */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--sage)]">
              05 · Education
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Academic{' '}
              <span className="italic font-normal text-[var(--plum)]">
                foundation
              </span>
              .
            </h2>

            <div className="mt-8 space-y-4">
              {education.map((edu, index) => {
                const tone = getTone(edu.tone);
                return (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className="rounded-3xl surface-card p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${tone.bgSoft} ${tone.text}`}
                        >
                          <GraduationCap className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-editorial text-xl font-semibold text-[var(--ink)]">
                            {edu.degree}
                          </h3>
                          <p className="text-sm text-[var(--ink-secondary)]">
                            {edu.specialization}
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">
                            {edu.institution}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]">
                        {edu.period}
                      </span>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                          {edu.scoreLabel}
                        </span>
                        <span className={`font-semibold ${tone.text}`}>
                          {edu.scoreValue}
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${edu.progress}%` }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full rounded-full ${tone.bgSolid}`}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--rose)]">
              Credentials
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Certifications &amp;{' '}
              <span className="italic font-normal text-[var(--sage)]">
                workshops
              </span>
              .
            </h2>

            <div className="mt-8 space-y-4">
              {certifications.map((cert, index) => {
                const tone = getTone(cert.tone);
                return (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="group rounded-3xl surface-card p-6 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${tone.bgSoft} ${tone.text}`}
                      >
                        <Award className="h-5 w-5" />
                      </span>
                      <div>
                        <span
                          className={`inline-block rounded-full ${tone.bgSoft} px-2.5 py-0.5 font-mono text-[10px] font-medium ${tone.text}`}
                        >
                          {cert.period}
                        </span>
                        <h3 className="mt-2 font-editorial text-lg font-semibold leading-snug text-[var(--ink)]">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
