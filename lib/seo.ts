import type { Metadata } from 'next';

export const site = new URL(process.env.SITE_URL || 'https://derr1ck.vercel.app');
export const author = 'Derrick Mugisha';
export const portrait = '/images/188050182.png';

export function pageMetadata(path: string, title: string, description: string, article?: { image: string; date: string }): Metadata {
  const url = new URL(path, site);
  const images = article ? [article.image] : [{ url: portrait, width: 460, height: 460, alt: author }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, images, siteName: author,
      ...(article ? { type: 'article', publishedTime: article.date } : { type: 'website' }),
    },
    twitter: {
      card: article ? 'summary_large_image' : 'summary',
      title, description, images, creator: '@__derr1ck__',
    },
  };
}
