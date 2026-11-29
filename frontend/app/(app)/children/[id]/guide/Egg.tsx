/** One egg in the milestone nest: speckled while waiting, and a chick
 * peeking out of the cracked shell once the milestone is spotted.
 * Decorative only (the cards say the same thing in words). */
export function Egg({ hatched, className = "" }: { hatched: boolean; className?: string }) {
  if (!hatched) {
    return (
      <svg viewBox="0 0 32 40" aria-hidden="true" focusable="false" className={className}>
        <path d="M16 3C9 3 4 15 4 24.5a12 12 0 0 0 24 0C28 15 23 3 16 3Z" className="fill-page" />
        <circle cx="12" cy="17" r="1.6" className="fill-line-strong" opacity="0.55" />
        <circle cx="19.5" cy="13" r="1.2" className="fill-line-strong" opacity="0.5" />
        <circle cx="20" cy="25" r="1.8" className="fill-line-strong" opacity="0.45" />
        <circle cx="11" cy="28" r="1.1" className="fill-line-strong" opacity="0.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 40" aria-hidden="true" focusable="false" className={className}>
      <g className="np-pop-in">
        <circle cx="16" cy="19" r="9.5" className="fill-lime" />
        <circle cx="12.8" cy="17.5" r="1.4" className="fill-night" />
        <circle cx="19.2" cy="17.5" r="1.4" className="fill-night" />
        <path d="M14.4 20.6h3.2L16 22.8Z" className="fill-chart-child" />
        <path d="M14.5 9.8c.6-2 1.6-3 2.6-3.3-.2 1.2.1 2.2.8 3" fill="none" strokeWidth="1.4" strokeLinecap="round" className="stroke-lime" />
      </g>
      <path d="M4 26.5 8.4 23l3.9 3.4L16 23l3.7 3.4 3.9-3.4 4.4 3.5A12 12 0 0 1 4 26.5Z" className="fill-page" />
    </svg>
  );
}
