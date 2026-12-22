import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';
import { getTone } from '../utils/tones';

export default function Skills() {
  const [selected, setSelected] = useState('all');

  const visibleCategories =
    selected === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selected);

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--bg-alt)]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--sage)]">
              02 · Technical Toolkit
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Skills &amp;{' '}
              <span className="italic font-normal text-[var(--plum)]">
                technologies
              </span>{' '}
              I work with.
            </h2>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === 'all'}
              onClick={() => setSelected('all')}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                selected === 'all'
                  ? 'bg-[var(--ink)] text-[var(--bg)] shadow-sm'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              All
            </button>
            {skillCategories.map((cat) => {
              const isActive = selected === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(cat.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[var(--plum)] text-[var(--bg)] shadow-sm'
                      : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const tone = getTone(category.tone);
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className={`rounded-3xl surface-card p-6 ${
                    selected !== 'all' ? 'sm:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-editorial text-xl font-semibold text-[var(--ink)]">
                      {category.label}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${tone.bgSoft} ${tone.text}`}
                    >
                      {category.skills.length} items
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-1.5 rounded-full border ${tone.border} bg-[var(--bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-transform duration-200 hover:-translate-y-0.5`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
