import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = (process.env.NEXT_DIST_DIR || '.next') + '/server/app';
const read = file => readFileSync(root + '/' + file, 'utf8');
const urls = [...read('sitemap.xml.body').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const origin = new URL(process.argv[2] || 'https://derr1ck.vercel.app').origin;
assert.ok(read('robots.txt.body').includes('Sitemap: ' + origin + '/sitemap.xml'));
const expected = ['/', '/about', '/work', '/blog', '/changelog', '/services', '/contact'];
for (const dir of ['project', 'blog']) {
  for (const file of readdirSync(root + '/' + dir)) {
    if (file.endsWith('.html')) expected.push('/' + dir + '/' + file.slice(0, -5));
  }
}
assert.deepEqual(urls.sort(), expected.map(path => origin + path).sort());

const titles = new Set();
const descriptions = new Set();
for (const url of urls) {
  const path = new URL(url).pathname;
  const html = read((path === '/' ? 'index' : path.slice(1)) + '.html');
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), 'Missing or duplicate title on ' + url);
  assert.ok(description && !descriptions.has(description), 'Missing or duplicate description on ' + url);
  titles.add(title);
  descriptions.add(description);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, url);
  assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).href, url);
  assert.equal(new URL(html.match(/property="og:url" content="([^"]+)"/)[1]).href, url);
  const card = path.startsWith('/blog/') ? 'summary_large_image' : 'summary';
  assert.ok(html.includes(`name="twitter:card" content="${card}"`), url);
  assert.ok(html.includes(`name="twitter:title" content="${title}"`), url);
  assert.ok(html.includes(`name="twitter:description" content="${description}"`), url);
  assert.match(html, /name="twitter:image" content="https:\/\/[^"]+"/, url);
  const header = html.match(/<header\b.*?<\/header>/s)?.[0];
  assert.ok(header?.includes('href="https://www.linkedin.com/in/derrickmugisha/"'), url);
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, url);
  if (path === '/' || path.startsWith('/blog/')) {
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
    assert.equal(data['@type'], path === '/' ? 'Person' : 'BlogPosting');
    assert.equal(data.mainEntityOfPage ?? data.url, url);
  }
}
assert.match(read('index.html'), /<a [^>]*href="\/project\//);
console.log('Verified SEO output for ' + urls.length + ' public pages on ' + origin);
