# Derrick Mugisha · Developer portfolio

[Portfolio](https://derr1ck.vercel.app) · [GitHub](https://github.com/Derrick-MUGISHA) · [Search release checklist](md/seo.md)

Derrick Mugisha is a full stack developer and UI/UX designer based in Kigali, Rwanda. This repository powers his project gallery, development journal, service pages and contact form. It uses Next.js 16 App Router, React, TypeScript and Tailwind CSS, with GSAP and Three.js for interactive scenes.

## Run locally

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The public project gallery and journal use local data. Firebase and Gmail require separate configuration. The build downloads Inter, Syne and Caveat from Google Fonts.

## Configure integrations

Use an untracked `.env.local` for local development. Configure the same variables in your hosting environment. For Docker Compose, use `.env` and run `docker compose up --build`.

| Setting | Purpose |
| --- | --- |
| `SITE_URL` | Public HTTPS origin for canonical links, social cards, structured data and the sitemap. Defaults to `https://derr1ck.vercel.app`. Set before building. |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase web app configuration. These values are included in the browser bundle at build time. |
| `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Server credentials for Firebase Admin. The private key accepts escaped newlines. |
| `ADMIN_SETUP_SECRET` | Server secret for admin setup. |
| `EMAIL_USER`, `EMAIL_PASSWORD` | Gmail credentials used by the server email handler. |

Keep private credentials out of source control and browser code. See [SECURITY.md](SECURITY.md) for vulnerability reporting.

## Update the portfolio

| Change | Source |
| --- | --- |
| Homepage and animated sections | `app/(visitors)/home-page.tsx` and `app/(visitors)/components/` |
| Project detail pages | [lib/projects.ts](lib/projects.ts) |
| Homepage gallery order and local thumbnails | [lib/showcase.ts](lib/showcase.ts) and `public/images/` |
| Published articles | [blog/data.ts](app/%28visitors%29/blog/data.ts) |
| Page titles and descriptions | Each public route’s `page.tsx` and [lib/seo.ts](lib/seo.ts) |
| Firebase administration and session checks | `app/admin/`, `app/api/` and [proxy.ts](proxy.ts) |

Keep existing IDs stable because they form public URLs. Match each gallery ID to a project. Add new article and project IDs to the corresponding local data file, then rebuild. The sitemap and detail routes use those files directly. Publishing in the admin interface alone does not update these static routes.

## Verify a production build

```sh
npm run build
npm run check:seo
npm start
```

For a custom domain, pass the expected production origin to the check, for example `npm run check:seo -- https://example.com`. Production builds use Webpack so they can run in environments that restrict Turbopack worker ports. Set `NEXT_DIST_DIR=.next-verify` for both build and check to keep a running dev server’s output separate.

Follow the [search release checklist](md/seo.md) after deploying. Review the [license](LICENSE) before reusing this repository.
