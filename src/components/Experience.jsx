import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { getTone } from '../utils/tones';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--rose)]">
            03 · Experience
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            Hands-on{' '}
            <span className="italic font-normal text-[var(--sage)]">
              roles &amp; internships
            </span>{' '}
            shaping my craft.
          </h2>
        </div>

        <div className="relative mt-12 space-y-6">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 hidden w-px bg-[var(--border-strong)] sm:block"
          />

          {experiences.map((exp, index) => {
            const tone = getTone(exp.tone);
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative sm:pl-14"
              >
                {/* Timeline dot */}
                <div
                  aria-hidden="true"
                  className={`absolute top-7 left-3 hidden h-4 w-4 rounded-full border-[3px] border-[var(--bg)] ${tone.bgSolid} shadow-sm sm:block`}
                />

                <div className="rounded-3xl surface-card p-6 transition-all duration-200 hover:-translate-y-0.5 sm:p-8">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-xl ${tone.bgSoft} ${tone.text}`}
                        >
                          <Briefcase className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-semibold text-[var(--ink)]">
                          {exp.company}
                        </span>
                      </div>
                      <h3 className="mt-2 font-editorial text-2xl font-semibold text-[var(--ink)]">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2 md:flex-col md:items-end">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full ${tone.bgSoft} px-3 py-1 font-mono text-[11px] font-medium ${tone.text}`}
                      >
                        <Calendar className="h-3 w-3" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs text-[var(--ink-secondary)]">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
