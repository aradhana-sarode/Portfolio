import { ArrowUp } from 'lucide-react';
import { navItems, profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--plum-soft)] font-editorial text-sm italic text-[var(--plum)]">
            {profile.monogram}
          </span>
          <div>
            <p className="text-sm font-semibold text-[var(--ink)]">
              {profile.name}
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              Crafted with React, Tailwind &amp; care · {new Date().getFullYear()}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[var(--ink-secondary)]">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="transition-colors hover:text-[var(--plum)]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#top"
          aria-label="Back to top"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--plum)] hover:text-[var(--plum)]"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
