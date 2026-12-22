import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Database,
  Github,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { getTone } from '../utils/tones';

function ProjectVisual({ type }) {
  if (type === 'health') {
    return (
      <div
        className="relative overflow-hidden rounded-2xl border border-[var(--border)] p-5"
        style={{
          background:
            'linear-gradient(135deg, var(--plum-soft) 0%, var(--bg) 52%, var(--rose-soft) 100%)',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--plum)] shadow-sm">
              <Activity className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[var(--ink)]">
                SHA Health Console
              </p>
              <p className="font-mono text-[10px] text-[var(--ink-muted)]">
                Gemini + Claude Powered
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--sage)]">
            JWT Secured
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-3 shadow-xs">
            <div className="flex items-center gap-2 text-[11px] font-medium text-[var(--plum)]">
              <Sparkles className="h-3.5 w-3.5" />
              AI Health Guidance
            </div>
            <div className="mt-2 h-2 w-4/5 rounded-full bg-[var(--plum-soft)]" />
            <div className="mt-1.5 h-2 w-3/5 rounded-full bg-[var(--rose-soft)]" />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 p-3">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--sage)]" />
              <p className="mt-1.5 text-[11px] font-semibold text-[var(--ink)]">
                Emergency Flow
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 p-3">
              <Database className="h-3.5 w-3.5 text-[var(--rose)]" />
              <p className="mt-1.5 text-[11px] font-semibold text-[var(--ink)]">
                MongoDB Sync
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[var(--border)] p-5"
      style={{
        background:
          'linear-gradient(135deg, var(--sage-soft) 0%, var(--bg) 52%, var(--plum-soft) 100%)',
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--sage)] shadow-sm">
            <HeartHandshake className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[var(--ink)]">
              Organ Sharing Portal
            </p>
            <p className="font-mono text-[10px] text-[var(--ink-muted)]">
              Spring Boot · Thymeleaf
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--plum)]">
          MySQL CRUD
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-3 shadow-xs">
          <div>
            <p className="text-[11px] font-semibold text-[var(--ink)]">
              Donor Registration
            </p>
            <p className="text-[10px] text-[var(--ink-muted)]">
              Verified records &amp; eligibility
            </p>
          </div>
          <span className="rounded-full bg-[var(--sage-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--sage)]">
            Active
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 p-3">
          <div>
            <p className="text-[11px] font-semibold text-[var(--ink)]">
              Recipient Matching
            </p>
            <p className="text-[10px] text-[var(--ink-muted)]">
              Spring MVC query layer
            </p>
          </div>
          <span className="rounded-full bg-[var(--rose-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--rose)]">
            Matched
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = ['All', 'Full Stack & AI', 'Java Full Stack'];
  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--bg-alt)]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--plum)]">
              04 · Featured Projects
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Selected{' '}
              <span className="italic font-normal text-[var(--rose)]">builds</span>{' '}
              from idea to API.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  filter === cat
                    ? 'bg-[var(--ink)] text-[var(--bg)] shadow-sm'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const tone = getTone(project.tone);
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="group flex flex-col rounded-[2rem] surface-card p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7"
                >
                  <ProjectVisual type={project.previewType} />

                  <div className="mt-6 flex items-center justify-between">
                    <span
                      className={`rounded-full ${tone.bgSoft} px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider ${tone.text}`}
                    >
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-editorial text-2xl font-semibold text-[var(--ink)]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[var(--plum)] transition-opacity hover:opacity-80"
                    >
                      View Case Study
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] surface-card p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:border-[var(--rose)] hover:text-[var(--rose)]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--plum)]">
                Case Study {activeProject.number} · {activeProject.category}
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-editorial text-2xl font-semibold text-[var(--ink)] sm:text-3xl"
              >
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeProject.tagline}
              </p>

              <div className="mt-6">
                <ProjectVisual type={activeProject.previewType} />
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Key Contributions
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--plum)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--sage)]" />
                  Architecture Overview
                </h4>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeProject.architecture.map((step) => (
                    <div
                      key={step.layer}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-3.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--plum)]">
                        {step.layer}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[var(--plum-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--plum)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="cursor-pointer rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
                >
                  Close
                </button>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--plum)] px-5 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  <Github className="h-3.5 w-3.5" />
                  Open GitHub Repository
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
