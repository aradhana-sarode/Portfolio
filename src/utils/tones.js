export const toneStyles = {
  plum: {
    text: 'text-[var(--plum)]',
    bgSoft: 'bg-[var(--plum-soft)]',
    bgSolid: 'bg-[var(--plum)]',
    border: 'border-[color-mix(in_srgb,var(--plum)_28%,transparent)]',
    ring: 'ring-[color-mix(in_srgb,var(--plum)_25%,transparent)]',
    dot: 'bg-[var(--plum)]',
  },
  rose: {
    text: 'text-[var(--rose)]',
    bgSoft: 'bg-[var(--rose-soft)]',
    bgSolid: 'bg-[var(--rose)]',
    border: 'border-[color-mix(in_srgb,var(--rose)_30%,transparent)]',
    ring: 'ring-[color-mix(in_srgb,var(--rose)_25%,transparent)]',
    dot: 'bg-[var(--rose)]',
  },
  sage: {
    text: 'text-[var(--sage)]',
    bgSoft: 'bg-[var(--sage-soft)]',
    bgSolid: 'bg-[var(--sage)]',
    border: 'border-[color-mix(in_srgb,var(--sage)_28%,transparent)]',
    ring: 'ring-[color-mix(in_srgb,var(--sage)_25%,transparent)]',
    dot: 'bg-[var(--sage)]',
  },
};

export function getTone(tone = 'plum') {
  return toneStyles[tone] || toneStyles.plum;
}
