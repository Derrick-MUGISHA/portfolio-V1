/**
 * Public-domain master paintings (via Wikimedia Commons) used as cover art for
 * repositories and on the testimonial wall. Always credit title + artist + year
 * where they are shown.
 */
export type Masterpiece = {
  src: string;
  title: string;
  artist: string;
  year: string;
  medium: string;
  /** CSS object-position: keeps the subject in frame when cropped square */
  focus?: string;
  /** dominant colour, used for placeholders and tints */
  tone: string;
};

export const MASTERPIECES: Masterpiece[] = [
  { src: '/images/art/wave.webp', medium: 'Woodblock print', title: 'The Great Wave off Kanagawa', artist: 'Katsushika Hokusai', year: 'c. 1831', focus: '30% 50%', tone: '#1e3b5c' },
  { src: '/images/art/pearl.webp', medium: 'Oil on canvas', title: 'Girl with a Pearl Earring', artist: 'Johannes Vermeer', year: 'c. 1665', focus: '55% 35%', tone: '#2a2418' },
  { src: '/images/art/sunflowers.webp', medium: 'Oil on canvas', title: 'Sunflowers', artist: 'Vincent van Gogh', year: '1888', focus: '50% 35%', tone: '#c9a334' },
  { src: '/images/art/wanderer.webp', medium: 'Oil on canvas', title: 'Wanderer above the Sea of Fog', artist: 'Caspar David Friedrich', year: 'c. 1818', focus: '50% 40%', tone: '#6d7480' },
  { src: '/images/art/kiss.webp', medium: 'Oil and gold leaf on canvas', title: 'The Kiss', artist: 'Gustav Klimt', year: '1908', focus: '50% 30%', tone: '#a5862c' },
  { src: '/images/art/fuji.webp', medium: 'Woodblock print', title: 'Fine Wind, Clear Morning', artist: 'Katsushika Hokusai', year: 'c. 1831', focus: '60% 50%', tone: '#a2322a' },
  { src: '/images/art/venus.webp', medium: 'Tempera on canvas', title: 'The Birth of Venus', artist: 'Sandro Botticelli', year: 'c. 1485', focus: '50% 40%', tone: '#5f8f88' },
  { src: '/images/art/milkmaid.webp', medium: 'Oil on canvas', title: 'The Milkmaid', artist: 'Johannes Vermeer', year: 'c. 1658', focus: '50% 40%', tone: '#5b5a45' },
  { src: '/images/art/sunrise.webp', medium: 'Oil on canvas', title: 'Impression, Sunrise', artist: 'Claude Monet', year: '1872', focus: '45% 50%', tone: '#5d6f73' },
  { src: '/images/art/hunters.webp', medium: 'Oil on panel', title: 'Hunters in the Snow', artist: 'Pieter Bruegel the Elder', year: '1565', focus: '30% 50%', tone: '#8e9a95' },
  { src: '/images/art/lilies.webp', medium: 'Oil on canvas', title: 'Water Lilies', artist: 'Claude Monet', year: '1906', focus: '50% 50%', tone: '#4d6c8a' },
  { src: '/images/art/jatte.webp', medium: 'Oil on canvas', title: 'A Sunday on La Grande Jatte', artist: 'Georges Seurat', year: '1884', focus: '70% 50%', tone: '#5b7a4b' },
  { src: '/images/art/temeraire.webp', medium: 'Oil on canvas', title: 'The Fighting Temeraire', artist: 'J. M. W. Turner', year: '1839', focus: '35% 50%', tone: '#8a6a4a' },
];

export const masterpiece = (i: number) => MASTERPIECES[((i % MASTERPIECES.length) + MASTERPIECES.length) % MASTERPIECES.length];

/**
 * Public-domain master drawings: studies, engravings and notebook pages.
 * Used as the repository covers and for the full-screen sketch wall.
 */
export const SKETCHES: Masterpiece[] = [
  { src: '/images/sketches/vitruvian.webp', title: 'Vitruvian Man', artist: 'Leonardo da Vinci', year: 'c. 1490', medium: 'Pen and ink on paper', focus: '50% 45%', tone: '#d9cdb0' },
  { src: '/images/sketches/flying.webp', title: 'Design for a Flying Machine', artist: 'Leonardo da Vinci', year: 'c. 1488', medium: 'Pen and ink on paper', focus: '50% 50%', tone: '#e6dcc4' },
  { src: '/images/sketches/hands.webp', title: 'Praying Hands', artist: 'Albrecht Dürer', year: '1508', medium: 'Brush and ink on blue paper', focus: '50% 45%', tone: '#5d86a8' },
  { src: '/images/sketches/rhino.webp', title: 'Rhinoceros', artist: 'Albrecht Dürer', year: '1515', medium: 'Woodcut', focus: '50% 55%', tone: '#d8d4c8' },
  { src: '/images/sketches/leo-self.webp', title: 'Portrait of a Man in Red Chalk', artist: 'Leonardo da Vinci', year: 'c. 1512', medium: 'Red chalk on paper', focus: '50% 35%', tone: '#d7b48c' },
  { src: '/images/sketches/embryo.webp', title: 'Studies of the Foetus in the Womb', artist: 'Leonardo da Vinci', year: 'c. 1511', medium: 'Pen and ink, chalk', focus: '40% 40%', tone: '#cdb88f' },
  { src: '/images/sketches/tank.webp', title: 'Design for a Fighting Vehicle', artist: 'Leonardo da Vinci', year: 'c. 1487', medium: 'Pen and ink on paper', focus: '50% 50%', tone: '#e3d5bd' },
  { src: '/images/sketches/melencolia.webp', title: 'Melencolia I', artist: 'Albrecht Dürer', year: '1514', medium: 'Engraving', focus: '55% 50%', tone: '#bdb8ad' },
  { src: '/images/sketches/lifebuoy.webp', title: 'Studies of Flying Machines', artist: 'Leonardo da Vinci', year: 'c. 1487', medium: 'Pen and ink on paper', focus: '50% 35%', tone: '#e2d7c3' },
  { src: '/images/sketches/haman.webp', title: 'Study for Haman', artist: 'Michelangelo', year: 'c. 1511', medium: 'Red chalk on paper', focus: '50% 40%', tone: '#e7cdb3' },
  { src: '/images/sketches/deposition.webp', title: 'Study for a Deposition', artist: 'Michelangelo', year: '16th century', medium: 'Red chalk on paper', focus: '50% 40%', tone: '#e2b79a' },
];

export const sketch = (i: number) => SKETCHES[((i % SKETCHES.length) + SKETCHES.length) % SKETCHES.length];

/**
 * The same drawings re-inked as tattoo flash (solid black + dotwork on
 * cream), used for the repository covers only. Credit them as renderings
 * "after" the original artist.
 */
export const tattoo = (i: number): Masterpiece => {
  const base = sketch(i);
  return { ...base, src: base.src.replace('/images/sketches/', '/images/tattoo/'), tone: '#f4ead7', medium: `Tattoo-flash rendering after the ${base.medium.toLowerCase()} original` };
};

/**
 * Pencil studies after the most famous paintings (public domain originals,
 * rendered as white line drawings on transparent ground, like the Medusa). Used in pairs beside the Services
 * deck: card i shows STUDIES[2i] on the left and STUDIES[2i + 1] on the right.
 */
export type Study = { src: string; title: string; artist: string; year: string; w: number; h: number };
export const STUDIES: Study[] = [
  { src: '/images/lines/mona.webp', title: 'Mona Lisa', artist: 'Leonardo da Vinci', year: 'c. 1503', w: 483, h: 720 },
  { src: '/images/lines/starry.webp', title: 'The Starry Night', artist: 'Vincent van Gogh', year: '1889', w: 720, h: 575 },
  { src: '/images/lines/pearl.webp', title: 'Girl with a Pearl Earring', artist: 'Johannes Vermeer', year: 'c. 1665', w: 608, h: 720 },
  { src: '/images/lines/wave.webp', title: 'The Great Wave', artist: 'Katsushika Hokusai', year: 'c. 1831', w: 720, h: 484 },
  { src: '/images/lines/scream.webp', title: 'The Scream', artist: 'Edvard Munch', year: '1893', w: 579, h: 720 },
  { src: '/images/lines/adam.webp', title: 'The Creation of Adam', artist: 'Michelangelo', year: 'c. 1512', w: 720, h: 328 },
  { src: '/images/lines/kiss.webp', title: 'The Kiss', artist: 'Gustav Klimt', year: '1908', w: 718, h: 720 },
  { src: '/images/lines/venus.webp', title: 'The Birth of Venus', artist: 'Sandro Botticelli', year: 'c. 1485', w: 720, h: 453 },
  { src: '/images/lines/wanderer.webp', title: 'Wanderer above the Sea of Fog', artist: 'Caspar David Friedrich', year: 'c. 1818', w: 563, h: 720 },
  { src: '/images/lines/supper.webp', title: 'The Last Supper', artist: 'Leonardo da Vinci', year: 'c. 1498', w: 720, h: 360 },
  { src: '/images/lines/sunflowers.webp', title: 'Sunflowers', artist: 'Vincent van Gogh', year: '1888', w: 571, h: 720 },
  { src: '/images/lines/liberty.webp', title: 'Liberty Leading the People', artist: 'Eugène Delacroix', year: '1830', w: 720, h: 571 },
];
