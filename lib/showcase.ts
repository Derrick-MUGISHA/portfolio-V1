/**
 * Work shown in the home page's WebGL hero ring, works index and gallery.
 * Images are local (same-origin) so three.js can use them as textures.
 * `category` is a short label — edit freely.
 */
export interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export const showcase: ShowcaseItem[] = [
  { id: 'project8', title: 'Vidari Pay', category: 'Fintech · Web app', image: '/images/hero-project-8.webp' },
  { id: 'project9', title: 'Igire Rwanda', category: 'Non-profit · Website', image: '/images/hero-project-9.webp' },
  { id: 'project10', title: 'Igire Events', category: 'Event management', image: '/images/hero-project-10.webp' },
  { id: 'project5', title: 'Rwanda Hub Connect', category: 'Platform · Full stack', image: '/images/rwanda-hub-connect.webp' },
  { id: 'project7', title: 'DeveQuiz', category: 'EdTech · Web app', image: '/images/hero-project-7.webp' },
  { id: 'project11', title: 'Rwanda Districts', category: 'Open source · Data', image: '/images/hero-project-11.webp' },
  { id: 'project12', title: 'DevQuz', category: 'Learning platform', image: '/images/hero-project-12.webp' },
  { id: 'project6', title: 'M2You', category: 'Web app', image: '/images/hero-project-6.webp' },
];
