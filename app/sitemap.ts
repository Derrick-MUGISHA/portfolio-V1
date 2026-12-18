import type { MetadataRoute } from 'next';
import { site } from '@/lib/seo';
import { featuredProjects } from '@/lib/projects';
import { blogPosts } from './(visitors)/blog/data';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/', '/about', '/work', '/services', '/blog', '/contact', '/changelog',
    ...featuredProjects.map(({ id }) => `/project/${id}`),
    ...blogPosts.map(({ id }) => `/blog/${id}`),
  ].map(path => ({ url: new URL(path, site).href }));
}
