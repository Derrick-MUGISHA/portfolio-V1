import { notFound } from 'next/navigation';
import { author, pageMetadata, site } from '@/lib/seo';
import { blogPosts, getPostById } from '../data';
import Article from './Article';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const post = getPostById(id) ?? notFound();
  return pageMetadata(`/blog/${id}`, `${post.title} | ${author}`, post.excerpt, post);
}

export default async function BlogPage({ params }: Props) {
  const { id } = await params;
  const post = getPostById(id) ?? notFound();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    mainEntityOfPage: new URL(`/blog/${id}`, site).href,
    author: { '@type': 'Person', name: author, url: site.href },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <Article post={post} />
    </>
  );
}
