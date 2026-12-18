import type { IconType } from 'react-icons';
import { RiCodeSSlashLine, RiInvisionFill } from 'react-icons/ri';
import {
  SiAngular,
  SiSvelte,
  SiVuedotjs,
  SiCss,
  SiDocker,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiOpenjdk,
  SiPython,
  SiThreedotjs,
  SiVercel,
  SiExpress,
  SiFigma,
  SiFramer,
  SiGraphql,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiSass,
  SiShadcnui,
  SiSketch,
  SiTailwindcss,
  SiTypescript,
  SiWebpack,
} from 'react-icons/si';

/**
 * Official brand marks (Simple Icons via react-icons) in each brand's colour.
 * `currentColor` brands (black logos) follow the text colour so they stay
 * visible in dark and light themes. Simple Icons dropped Adobe's marks, so
 * InVision comes from remixicon and Adobe XD is drawn as its tile.
 */
const SI: Record<string, { Icon: IconType; color: string }> = {
  vue: { Icon: SiVuedotjs, color: '#42B883' },
  angular: { Icon: SiAngular, color: '#DD0031' },
  svelte: { Icon: SiSvelte, color: '#FF3E00' },
  react: { Icon: SiReact, color: '#61DAFB' },
  'node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  express: { Icon: SiExpress, color: 'currentColor' },
  typescript: { Icon: SiTypescript, color: '#3178C6' },
  mongodb: { Icon: SiMongodb, color: '#47A248' },
  figma: { Icon: SiFigma, color: '#F24E1E' },
  sketch: { Icon: SiSketch, color: '#F7B500' },
  redux: { Icon: SiRedux, color: '#764ABC' },
  sass: { Icon: SiSass, color: '#CC6699' },
  webpack: { Icon: SiWebpack, color: '#8DD6F9' },
  postgresql: { Icon: SiPostgresql, color: '#4169E1' },
  graphql: { Icon: SiGraphql, color: '#E10098' },
  'next.js': { Icon: SiNextdotjs, color: 'currentColor' },
  'tailwind css': { Icon: SiTailwindcss, color: '#06B6D4' },
  'framer motion': { Icon: SiFramer, color: '#0055FF' },
  'shadcn ui': { Icon: SiShadcnui, color: 'currentColor' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  'three.js': { Icon: SiThreedotjs, color: 'currentColor' },
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: SiCss, color: '#663399' },
  firebase: { Icon: SiFirebase, color: '#FFCA28' },
  python: { Icon: SiPython, color: '#3776AB' },
  java: { Icon: SiOpenjdk, color: 'currentColor' },
  git: { Icon: SiGit, color: '#F05032' },
  github: { Icon: SiGithub, color: 'currentColor' },
  docker: { Icon: SiDocker, color: '#2496ED' },
  vercel: { Icon: SiVercel, color: 'currentColor' },
  jest: { Icon: SiJest, color: '#C21325' },
};

// Canvas SVGs do not inherit the page's text color.
export function cloudIcon(name: string, dark: boolean) {
  const { Icon, color } = SI[name.toLowerCase()];
  const ink = color === 'currentColor' ? (dark ? '#ffffff' : '#141414') : color;
  return <Icon key={name} size={100} color={ink} />;
}

const RI: Record<string, { Icon: IconType; color: string }> = {
  invision: { Icon: RiInvisionFill, color: '#FF3366' },
  'rest api': { Icon: RiCodeSSlashLine, color: '#8dffc8' },
};

/** Brand mark for a technology name (falls back to a code glyph). */
export default function TechIcon({ name, className = '' }: { name: string; className?: string }) {
  const key = name.toLowerCase();
  const box = `inline-grid h-[18px] w-[18px] shrink-0 place-items-center ${className}`;

  const si = SI[key];
  if (si) {
    return (
      <span aria-hidden className={box} style={{ color: si.color }}>
        <si.Icon size={15} />
      </span>
    );
  }

  if (key === 'adobe xd') {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={box}>
        <rect x="1" y="2" width="22" height="20" rx="4.5" fill="#470137" />
        <text x="12" y="16.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="10" fill="#FF61F6">
          Xd
        </text>
      </svg>
    );
  }

  const ri = RI[key] ?? { Icon: RiCodeSSlashLine, color: 'currentColor' };
  return (
    <span aria-hidden className={box} style={{ color: ri.color }}>
      <ri.Icon size={16} />
    </span>
  );
}
