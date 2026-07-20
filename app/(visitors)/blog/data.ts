export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | {
      type: 'terminal';
      lines: { text: string; kind: 'cmd' | 'out' | 'code' }[];
    };

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  tags: string[];
  content: ContentBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 'post1',
    title: 'Building Responsive Web Applications with React and Tailwind CSS',
    excerpt:
      'Learn how to create beautiful, responsive web applications using React and Tailwind CSS. This guide covers everything from setup to advanced techniques.',
    date: '2023-05-15',
    readTime: '8 min read',
    image:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200&auto=format&fit=crop',
    category: 'Frontend',
    tags: ['React', 'Tailwind CSS', 'Responsive Design'],
    content: [
      {
        type: 'p',
        text: "In today's digital landscape, creating responsive web applications is no longer optional — it's essential. Users access websites from smartphones, tablets, desktops, and everything in between. A responsive design ensures your application looks and works well on all of them.",
      },
      { type: 'h2', text: 'Why React and Tailwind CSS?' },
      {
        type: 'p',
        text: "React's component-based architecture makes it easy to build reusable UI elements that adapt to different screen sizes. Tailwind CSS is a utility-first framework whose responsive variants let you express breakpoint behavior directly in your markup — no context switching between files.",
      },
      { type: 'h2', text: 'Setting Up Your Project' },
      {
        type: 'p',
        text: 'Scaffold a React project and add Tailwind in under a minute:',
      },
      {
        type: 'terminal',
        lines: [
          { text: 'npx create-next-app@latest my-responsive-app', kind: 'cmd' },
          { text: '✔ Would you like to use Tailwind CSS? … Yes', kind: 'out' },
          { text: '✔ Would you like to use TypeScript? … Yes', kind: 'out' },
          { text: 'cd my-responsive-app && npm run dev', kind: 'cmd' },
          { text: '▲ Next.js ready on http://localhost:3000', kind: 'out' },
        ],
      },
      {
        type: 'p',
        text: 'Responsive behavior comes from breakpoint prefixes. This card stacks vertically on phones and switches to a side-by-side layout from the md breakpoint up:',
      },
      {
        type: 'terminal',
        lines: [
          { text: 'function Card() {', kind: 'code' },
          { text: '  return (', kind: 'code' },
          {
            text: '    <div className="flex flex-col md:flex-row rounded-lg overflow-hidden">',
            kind: 'code',
          },
          {
            text: '      <img className="h-48 w-full object-cover md:w-48" src="/cover.jpg" alt="" />',
            kind: 'code',
          },
          { text: '      <div className="p-8">', kind: 'code' },
          {
            text: '        <h3 className="text-lg md:text-xl font-semibold">Card Title</h3>',
            kind: 'code',
          },
          {
            text: '        <p className="mt-2 text-sm md:text-base text-gray-500">Description…</p>',
            kind: 'code',
          },
          { text: '      </div>', kind: 'code' },
          { text: '    </div>', kind: 'code' },
          { text: '  );', kind: 'code' },
          { text: '}', kind: 'code' },
        ],
      },
      { type: 'h2', text: 'Responsive Layouts and Typography' },
      {
        type: 'p',
        text: 'The same idea scales to whole layouts — one column on mobile, two on tablet, three on desktop — and to text sizes, spacing, even visibility. If you can see the breakpoints in the class names, you can reason about every screen size from one place.',
      },
      {
        type: 'terminal',
        lines: [
          {
            text: '<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">',
            kind: 'code',
          },
          { text: '  {items.map((item) => <Item key={item.id} {...item} />)}', kind: 'code' },
          { text: '</div>', kind: 'code' },
          { text: '', kind: 'code' },
          {
            text: '<h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">Responsive Heading</h1>',
            kind: 'code',
          },
        ],
      },
      { type: 'h2', text: 'Common Pitfalls to Avoid' },
      {
        type: 'p',
        text: 'The most frequent mistake is designing desktop-first and bolting mobile on afterward — you end up fighting overrides at every breakpoint. Start with the smallest screen, get the content order right, then add breakpoints only where the layout genuinely needs to change. The second trap is breakpoint sprawl: if a component needs four different layouts at four widths, it usually means the design itself is too fragile.',
      },
      {
        type: 'p',
        text: 'Also resist testing only in a resized browser window. Real phones differ in touch targets, font rendering, and safe areas. A quick pass on an actual device — or at minimum the devtools device emulator with touch simulation — catches problems that a dragged window never will.',
      },
      {
        type: 'p',
        text: "React's reusable components plus Tailwind's responsive utilities give you a design system that adapts everywhere. Master the mobile-first workflow, keep your breakpoints few and intentional, and responsive design stops being a chore — it becomes the default way you build.",
      },
    ],
  },
  {
    id: 'post2',
    title: 'The Power of Server Components in Next.js 13',
    excerpt:
      "Explore the new Server Components feature in Next.js 13 and how it can improve your application's performance and developer experience.",
    date: '2023-06-22',
    readTime: '10 min read',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    category: 'Full Stack',
    tags: ['Next.js', 'Server Components', 'Performance'],
    content: [
      {
        type: 'p',
        text: 'React Server Components flip the default: components render on the server unless you opt into the client. Less JavaScript ships to the browser, data fetching happens next to the data, and secrets never leave the server.',
      },
      { type: 'h2', text: 'Server by Default' },
      {
        type: 'p',
        text: 'In the App Router, every component is a Server Component unless the file starts with the "use client" directive. A server component can be async and await data directly — no useEffect, no loading state juggling:',
      },
      {
        type: 'terminal',
        lines: [
          { text: '// app/posts/page.tsx — a Server Component', kind: 'code' },
          { text: 'export default async function PostsPage() {', kind: 'code' },
          {
            text: "  const posts = await db.post.findMany({ orderBy: { date: 'desc' } });",
            kind: 'code',
          },
          { text: '  return (', kind: 'code' },
          { text: '    <ul>', kind: 'code' },
          {
            text: '      {posts.map((p) => <PostCard key={p.id} post={p} />)}',
            kind: 'code',
          },
          { text: '    </ul>', kind: 'code' },
          { text: '  );', kind: 'code' },
          { text: '}', kind: 'code' },
        ],
      },
      { type: 'h2', text: 'When You Need the Client' },
      {
        type: 'p',
        text: 'Interactivity — state, effects, event handlers — still lives in Client Components. The trick is to push them to the leaves of the tree so the interactive islands stay small:',
      },
      {
        type: 'terminal',
        lines: [
          { text: "'use client';", kind: 'code' },
          { text: '', kind: 'code' },
          { text: 'export function LikeButton({ postId }: { postId: string }) {', kind: 'code' },
          { text: '  const [liked, setLiked] = useState(false);', kind: 'code' },
          {
            text: '  return <button onClick={() => setLiked(!liked)}>{liked ? "♥" : "♡"}</button>;',
            kind: 'code',
          },
          { text: '}', kind: 'code' },
        ],
      },
      {
        type: 'p',
        text: 'The result: a page that is mostly static HTML streamed from the server, with small hydrated islands where the user actually interacts. Bundle sizes drop, Time to Interactive improves, and the data layer stays simple.',
      },
      { type: 'h2', text: 'Streaming and Suspense' },
      {
        type: 'p',
        text: 'Server Components pair naturally with Suspense. Wrap slow sections in a Suspense boundary and Next.js streams the shell immediately, filling in each section as its data resolves. The user sees meaningful content in milliseconds instead of staring at a spinner while the slowest query finishes:',
      },
      {
        type: 'terminal',
        lines: [
          { text: '<Suspense fallback={<PostsSkeleton />}>', kind: 'code' },
          { text: '  <Posts />          {/* awaits its own data */}', kind: 'code' },
          { text: '</Suspense>', kind: 'code' },
          { text: '<Suspense fallback={<SidebarSkeleton />}>', kind: 'code' },
          { text: '  <TrendingSidebar /> {/* streams independently */}', kind: 'code' },
          { text: '</Suspense>', kind: 'code' },
        ],
      },
      {
        type: 'p',
        text: 'Think of it as parallelism for free: each boundary is its own loading unit, and the framework coordinates the streaming. Combined with fetch-level caching and revalidation, you get pages that are fast on first visit and nearly instant after — without writing a single client-side data hook.',
      },
    ],
  },
  {
    id: 'post3',
    title: 'Creating Stunning Animations with Framer Motion',
    excerpt:
      'Discover how to add beautiful, physics-based animations to your React applications using Framer Motion. From basic transitions to complex gesture-based interactions.',
    date: '2023-07-10',
    readTime: '12 min read',
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop',
    category: 'UI/UX',
    tags: ['Framer Motion', 'Animations', 'React'],
    content: [
      {
        type: 'p',
        text: 'Good animation is communication: it tells the user what changed, where things came from, and what to look at. Framer Motion makes physics-based motion declarative — you describe the end state, it handles the spring.',
      },
      { type: 'h2', text: 'From CSS Transitions to Springs' },
      {
        type: 'p',
        text: 'The core primitive is the motion component. Give it initial, animate, and transition props and it takes care of the rest:',
      },
      {
        type: 'terminal',
        lines: [
          { text: "import { motion } from 'framer-motion';", kind: 'code' },
          { text: '', kind: 'code' },
          { text: '<motion.div', kind: 'code' },
          { text: '  initial={{ opacity: 0, y: 24 }}', kind: 'code' },
          { text: '  animate={{ opacity: 1, y: 0 }}', kind: 'code' },
          {
            text: "  transition={{ type: 'spring', stiffness: 260, damping: 20 }}",
            kind: 'code',
          },
          { text: '>', kind: 'code' },
          { text: '  Hello, motion!', kind: 'code' },
          { text: '</motion.div>', kind: 'code' },
        ],
      },
      { type: 'h2', text: 'Gestures and Scroll' },
      {
        type: 'p',
        text: 'Hover, tap, drag, and in-view triggers are one-liners. This card lifts on hover, squashes on tap, and only animates in when it scrolls into the viewport:',
      },
      {
        type: 'terminal',
        lines: [
          { text: '<motion.article', kind: 'code' },
          { text: '  whileHover={{ y: -4, scale: 1.02 }}', kind: 'code' },
          { text: '  whileTap={{ scale: 0.97 }}', kind: 'code' },
          { text: '  initial={{ opacity: 0 }}', kind: 'code' },
          { text: '  whileInView={{ opacity: 1 }}', kind: 'code' },
          { text: '  viewport={{ once: true, margin: "-80px" }}', kind: 'code' },
          { text: '/>', kind: 'code' },
        ],
      },
      { type: 'h2', text: 'Orchestrating Sequences' },
      {
        type: 'p',
        text: 'Individual animations are easy; the craft is in choreography. Variants let a parent orchestrate its children — one prop change at the top ripples down with automatic stagger, which is how you get those satisfying cascading list entrances:',
      },
      {
        type: 'terminal',
        lines: [
          { text: 'const list = {', kind: 'code' },
          { text: '  hidden: { opacity: 0 },', kind: 'code' },
          { text: '  show: {', kind: 'code' },
          { text: '    opacity: 1,', kind: 'code' },
          { text: '    transition: { staggerChildren: 0.08 },', kind: 'code' },
          { text: '  },', kind: 'code' },
          { text: '};', kind: 'code' },
          { text: '', kind: 'code' },
          { text: '<motion.ul variants={list} initial="hidden" animate="show">', kind: 'code' },
          { text: '  {items.map((i) => <motion.li key={i} variants={item} />)}', kind: 'code' },
          { text: '</motion.ul>', kind: 'code' },
        ],
      },
      {
        type: 'p',
        text: 'Two rules keep motion tasteful: animate only transform and opacity (they run on the compositor and stay at 60fps), and respect prefers-reduced-motion — Framer Motion supports both out of the box. Motion should explain the interface, never audition for it.',
      },
    ],
  },
  {
    id: 'post4',
    title: 'Building a Scalable Backend with Node.js and Express',
    excerpt:
      'Learn how to design and implement a scalable backend architecture using Node.js and Express. Includes best practices for error handling, authentication, and more.',
    date: '2023-08-05',
    readTime: '15 min read',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
    category: 'Backend',
    tags: ['Node.js', 'Express', 'API Design'],
    content: [
      {
        type: 'p',
        text: 'A backend that survives real traffic is mostly about structure: clear layering, consistent error handling, and observability from day one. Express gives you the routing skeleton — the architecture is up to you.',
      },
      { type: 'h2', text: 'Project Structure That Scales' },
      {
        type: 'p',
        text: 'Separate routes, controllers, and services. Routes translate HTTP, controllers orchestrate, services hold business logic. When logic lives in services, you can test it without spinning up a server:',
      },
      {
        type: 'terminal',
        lines: [
          { text: 'src/', kind: 'out' },
          { text: '├── routes/       # HTTP endpoints, validation', kind: 'out' },
          { text: '├── controllers/  # request → service → response', kind: 'out' },
          { text: '├── services/     # business logic, no req/res', kind: 'out' },
          { text: '├── models/       # database schemas', kind: 'out' },
          { text: '└── middleware/   # auth, logging, errors', kind: 'out' },
        ],
      },
      { type: 'h2', text: 'Centralized Error Handling' },
      {
        type: 'p',
        text: 'Never scatter try/catch with ad-hoc res.status calls. Throw typed errors anywhere and let one middleware translate them into HTTP responses:',
      },
      {
        type: 'terminal',
        lines: [
          { text: 'class ApiError extends Error {', kind: 'code' },
          {
            text: '  constructor(public status: number, message: string) { super(message); }',
            kind: 'code',
          },
          { text: '}', kind: 'code' },
          { text: '', kind: 'code' },
          { text: '// the one place errors become responses', kind: 'code' },
          {
            text: 'app.use((err, req, res, next) => {',
            kind: 'code',
          },
          {
            text: '  const status = err instanceof ApiError ? err.status : 500;',
            kind: 'code',
          },
          {
            text: "  logger.error({ err, path: req.path });",
            kind: 'code',
          },
          {
            text: '  res.status(status).json({ error: err.message });',
            kind: 'code',
          },
          { text: '});', kind: 'code' },
        ],
      },
      { type: 'h2', text: 'Observability From Day One' },
      {
        type: 'p',
        text: "You can't fix what you can't see. Structured logging (one JSON object per request with a correlation id), a /health endpoint for your load balancer, and basic metrics — request rate, error rate, latency percentiles — turn 3 a.m. incidents from guesswork into a five-minute query. Add them before launch, not after the first outage.",
      },
      {
        type: 'p',
        text: 'Finally, handle shutdown gracefully: stop accepting new connections, let in-flight requests finish, close the database pool, then exit. Container orchestrators send SIGTERM and expect exactly this dance — get it right and deploys become invisible to users.',
      },
      {
        type: 'p',
        text: 'With clean layering, centralized errors, and observability in place, you have a foundation that scales horizontally behind a load balancer without surprises — and a codebase a new teammate can navigate on day one.',
      },
    ],
  },
  {
    id: 'post5',
    title: 'Mastering TypeScript: Advanced Types and Patterns',
    excerpt:
      'Take your TypeScript skills to the next level with advanced types, utility types, and design patterns that will make your code more robust and maintainable.',
    date: '2023-09-18',
    readTime: '11 min read',
    image:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=1200&auto=format&fit=crop',
    category: 'Programming',
    tags: ['TypeScript', 'Advanced Types', 'Design Patterns'],
    content: [
      {
        type: 'p',
        text: "TypeScript's type system is a language of its own. Used well, it turns whole classes of runtime bugs into red squiggles. The jump from good to great is learning to make illegal states unrepresentable.",
      },
      { type: 'h2', text: 'Discriminated Unions' },
      {
        type: 'p',
        text: 'Model state as a union with a literal discriminant and the compiler forces you to handle every case — no more "loading is true but there is also an error" limbo:',
      },
      {
        type: 'terminal',
        lines: [
          { text: 'type RequestState<T> =', kind: 'code' },
          { text: "  | { status: 'idle' }", kind: 'code' },
          { text: "  | { status: 'loading' }", kind: 'code' },
          { text: "  | { status: 'success'; data: T }", kind: 'code' },
          { text: "  | { status: 'error'; error: string };", kind: 'code' },
          { text: '', kind: 'code' },
          { text: 'function render(state: RequestState<User[]>) {', kind: 'code' },
          { text: '  switch (state.status) {', kind: 'code' },
          { text: "    case 'success': return <List users={state.data} />;  // data exists here", kind: 'code' },
          { text: "    case 'error':   return <Alert msg={state.error} />;  // error exists here", kind: 'code' },
          { text: '    default:        return <Spinner />;', kind: 'code' },
          { text: '  }', kind: 'code' },
          { text: '}', kind: 'code' },
        ],
      },
      { type: 'h2', text: 'Utility and Mapped Types' },
      {
        type: 'p',
        text: 'Derive types instead of duplicating them. When the source type changes, everything downstream updates for free:',
      },
      {
        type: 'terminal',
        lines: [
          { text: 'interface User { id: string; name: string; email: string; role: Role }', kind: 'code' },
          { text: '', kind: 'code' },
          { text: "type UserPreview = Pick<User, 'id' | 'name'>;", kind: 'code' },
          { text: 'type UserUpdate  = Partial<Omit<User, "id">>;', kind: 'code' },
          { text: 'type UsersById   = Record<string, User>;', kind: 'code' },
        ],
      },
      { type: 'h2', text: 'Type Safety at the Boundaries' },
      {
        type: 'p',
        text: "Types vanish at runtime, and the outside world doesn't read your interfaces. API responses, form input, and environment variables all need runtime validation — and with a schema library like Zod you validate once and infer the static type from the same source of truth:",
      },
      {
        type: 'terminal',
        lines: [
          { text: "import { z } from 'zod';", kind: 'code' },
          { text: '', kind: 'code' },
          { text: 'const UserSchema = z.object({', kind: 'code' },
          { text: '  id: z.string().uuid(),', kind: 'code' },
          { text: '  name: z.string().min(1),', kind: 'code' },
          { text: '  email: z.string().email(),', kind: 'code' },
          { text: '});', kind: 'code' },
          { text: '', kind: 'code' },
          { text: 'type User = z.infer<typeof UserSchema>;      // static type, for free', kind: 'code' },
          { text: 'const user = UserSchema.parse(await res.json()); // runtime guarantee', kind: 'code' },
        ],
      },
      {
        type: 'p',
        text: 'Reach for generics when behavior repeats across types, const assertions for exact literals, and satisfies to validate without widening. The goal is always the same: let the compiler carry the invariants so your tests can focus on behavior.',
      },
    ],
  },
  {
    id: 'post6',
    title: 'Implementing Authentication with NextAuth.js',
    excerpt:
      'A comprehensive guide to implementing authentication in your Next.js applications using NextAuth.js, including social logins, JWT, and database sessions.',
    date: '2023-10-07',
    readTime: '9 min read',
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop',
    category: 'Security',
    tags: ['Next.js', 'Authentication', 'NextAuth.js'],
    content: [
      {
        type: 'p',
        text: 'Authentication is the part of your app you least want to hand-roll. NextAuth.js (now Auth.js) gives you OAuth providers, sessions, and CSRF protection with a few dozen lines of configuration.',
      },
      { type: 'h2', text: 'Installation and Setup' },
      {
        type: 'terminal',
        lines: [
          { text: 'npm install next-auth', kind: 'cmd' },
          { text: 'added 18 packages in 4s', kind: 'out' },
          { text: 'npx auth secret', kind: 'cmd' },
          { text: '✔ Secret written to .env.local (AUTH_SECRET)', kind: 'out' },
        ],
      },
      {
        type: 'p',
        text: 'Configure your providers in one place. GitHub login for a developer-facing product is a two-minute job:',
      },
      {
        type: 'terminal',
        lines: [
          { text: '// auth.ts', kind: 'code' },
          { text: "import NextAuth from 'next-auth';", kind: 'code' },
          { text: "import GitHub from 'next-auth/providers/github';", kind: 'code' },
          { text: '', kind: 'code' },
          { text: 'export const { handlers, auth, signIn, signOut } = NextAuth({', kind: 'code' },
          { text: '  providers: [GitHub],', kind: 'code' },
          { text: "  session: { strategy: 'jwt' },", kind: 'code' },
          { text: '});', kind: 'code' },
        ],
      },
      { type: 'h2', text: 'Protecting Pages and APIs' },
      {
        type: 'p',
        text: 'Server Components can check the session directly — no client-side flash of protected content:',
      },
      {
        type: 'terminal',
        lines: [
          { text: 'export default async function DashboardPage() {', kind: 'code' },
          { text: '  const session = await auth();', kind: 'code' },
          { text: "  if (!session) redirect('/login');", kind: 'code' },
          { text: '  return <Dashboard user={session.user} />;', kind: 'code' },
          { text: '}', kind: 'code' },
        ],
      },
      { type: 'h2', text: 'A Practical Security Checklist' },
      {
        type: 'p',
        text: 'Beyond the happy path: keep AUTH_SECRET out of the repository and rotate it on a schedule, request only the OAuth scopes you actually use, set session maxAge deliberately rather than accepting defaults, and protect API route handlers with the same auth() check as pages — attackers call endpoints directly, not through your UI.',
      },
      {
        type: 'p',
        text: 'Choose JWT sessions for stateless simplicity or database sessions when you need server-side revocation — the ability to end a specific session the moment a laptop is reported stolen. Either way, the boring habits are the ones that keep you out of the incident channel: least privilege, short-lived tokens, and an audit trail for sign-ins.',
      },
    ],
  },
];

export const getPostById = (id: string) =>
  blogPosts.find((post) => post.id === id);
