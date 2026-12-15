/**
 * The site's arrow, drawn as an SVG so every device shows the same line icon.
 * (Unicode arrows like ↗ turn into colour emoji on iPhones.)
 */
const PATHS = {
  'up-right': 'M7 17 17 7M8.5 7H17v8.5',
  right: 'M4.5 12h15M13.5 6l6 6-6 6',
  left: 'M19.5 12h-15M10.5 6l-6 6 6 6',
  down: 'M12 4.5v15M6 13.5l6 6 6-6',
} as const;

export default function Arrow({ dir = 'up-right', className = '' }: { dir?: keyof typeof PATHS; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block h-[0.95em] w-[0.95em] shrink-0 align-[-0.12em] ${className}`}
    >
      <path d={PATHS[dir]} />
    </svg>
  );
}
