/** A sleepy crescent moon with a few stars, for the night-time Sleep panel.
 * Decorative only. */
export function Moon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false" className={className}>
      <path d="M78 18a44 44 0 1 0 24 70A40 40 0 0 1 78 18Z" className="fill-night-yellow" opacity="0.9" />
      <path d="M58 64q4 4 8 0M76 60q4 4 8 0" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-night" />
      <circle cx="30" cy="22" r="3" className="fill-night-yellow" />
      <circle cx="18" cy="52" r="2" className="fill-night-yellow" opacity="0.7" />
      <circle cx="104" cy="28" r="2.5" className="fill-night-yellow" opacity="0.8" />
    </svg>
  );
}
