import Homepage from './(visitors)/home-page';
import { pageMetadata, site, portrait } from '@/lib/seo';

export const metadata = pageMetadata(
  '/',
  'Derrick Mugisha | Full Stack Developer in Kigali, Rwanda',
  'Explore web apps, UI/UX design and open source projects by Derrick Mugisha, a full stack developer based in Kigali, Rwanda. Read his articles or discuss a project.',
);

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Derrick Mugisha',
  url: site.href,
  image: new URL(portrait, site).href,
  sameAs: [
    'https://github.com/Derrick-MUGISHA',
    'https://www.linkedin.com/in/derrickmugisha/',
    'https://x.com/__derr1ck__',
  ],
  jobTitle: 'Full Stack Software Developer',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kigali',
    addressCountry: 'RW',
  },
  knowsAbout: [
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Python',
    'Java',
    'Node.js',
    'UI/UX Design',
    'Full Stack Development',
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Homepage />
    </>
  );
}
