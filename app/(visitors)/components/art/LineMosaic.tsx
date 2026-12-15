import { STUDIES } from '@/lib/masterpieces';
import styles from './line-mosaic.module.css';

// 128px copies of the white-line studies (public/images/lines/tiny): ~100 KB for all of them
const ART = [...STUDIES.map((s) => s.src.replace('/images/lines/', '/images/lines/tiny/')), '/images/lines/tiny/medusa-lines.webp'];

/** Deterministic pseudo-random in [0, 1], so server and client render the same tiles. */
const rand = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// Enough tiles for a 2560px screen; the grid wraps to any width and hides the rest.
const TILES = Array.from({ length: 540 }, (_, i) => ({
  src: ART[Math.floor(rand(i, 11) * ART.length) % ART.length],
  delay: rand(i, 13) * 0.9,
}));

/**
 * The master paintings, drawn in white lines, as hundreds of tiny tiles
 * covering the screen. Rendered in the first HTML so they sparkle in at once;
 * `leaving` makes them grow and clear away.
 */
export default function LineMosaic({ leaving = false, className = '' }: { leaving?: boolean; className?: string }) {
  return (
    <div aria-hidden className={`${styles.mosaic} ${className}`} data-leaving={leaving ? '' : undefined}>
      {TILES.map((t, i) => (
        <span key={i} className={styles.tile} style={{ animationDelay: `${t.delay.toFixed(2)}s` }}>
          <img src={t.src} alt="" decoding="async" />
        </span>
      ))}
    </div>
  );
}
