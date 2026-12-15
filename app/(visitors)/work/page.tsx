'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code, Star, GitFork, Award, X } from 'lucide-react';
import { SiGithub as Github } from 'react-icons/si';
import { Button } from '@/app/(visitors)/components/ui/button';
import { Badge } from '@/app/(visitors)/components/ui/badge';
import { BlurFade } from '@/components/ui/blur-fade';
import { fetchGitHubData } from '@/lib/github';
import type { GitHubData, Repository } from '@/types/github';
import PageHead from '@/app/(visitors)/components/art/PageHead';
import { tattoo } from '@/lib/masterpieces';
import { featuredProjects } from '@/lib/projects';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
  skills: string[];
}

type Project = (typeof featuredProjects)[number];

type WorkItem =
  | { kind: 'project'; id: string; project: Project }
  | { kind: 'repo'; id: string; repo: Repository }
  | { kind: 'cert'; id: string; cert: Certificate };

const certificates: Certificate[] = [
  {
    id: 'cert1',
    title: 'Web Development',
    issuer: 'SheCanCode',
    date: '2022',
    image: 'https://i.postimg.cc/gkVp9S67/Derrick-MUGISHA.png',
    link: 'https://drive.google.com/file/d/1Fc9Cti9rRJ3ql_C4xCQYIfFjJG_SIswl/view?usp=drive_link',
    skills: [
      'JavaScript',
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'TypeScript',
      'Tailwind CSS',
      'Git',
      'GitHub',
      'HTML',
      'CSS',
    ],
  },
  {
    id: 'cert2',
    title: 'Digital Skill certificate',
    issuer: 'Rwanda Eduction Board',
    date: '2021',
    image: 'https://i.postimg.cc/sDhFYncX/0479290133-MD.png',
    link: 'https://drive.google.com/file/d/1-qEq9EoG8sGKAx1MdpZrQi2Sz73hC26u/view?usp=drive_link',
    skills: ['React', 'Redux', 'React Hooks', 'Context API'],
  },
  {
    id: 'cert3',
    title: 'freeCodeCamp frontend development',
    issuer: 'freeCodeCamp',
    date: '2020',
    image:
      'https://i.postimg.cc/C56qwhtF/www-freecodecamp-org-certification-MUGISHA-Derrick-responsive-web-design.png',
    link: 'https://www.freecodecamp.org/certification/MUGISHA__Derrick/responsive-web-design',
    skills: ['React', 'Redux', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'cert4',
    title: 'javaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: '2021',
    image:
      'https://i.postimg.cc/XJsZgNnw/www-freecodecamp-org-certification-MUGISHA-Derrick-javascript-algorithms-and-data-structures-v8.png',
    link: 'https://www.freecodecamp.org/certification/MUGISHA__Derrick/javascript-algorithms-and-data-structures-v8',
    skills: ['javascript', 'Data Structures', 'Algorithms'],
  },
  {
    id: 'cert5',
    title: 'Internship',
    issuer: 'Codveda Technology',
    date: '2025',
    image: 'https://i.postimg.cc/BncDhf9V/internship-offer-letter.png',
    link: 'https://example.com/cert5',
    skills: [
      'Frontend',
      'Backend',
      'Node.js',
      'MongoDB',
      'Express.js',
      'React',
      'Redux',
    ],
  },
];

// Round-robin the three sources so the grid feels mixed, not grouped
function interleave(
  projects: Project[],
  repos: Repository[],
  certs: Certificate[],
): WorkItem[] {
  const items: WorkItem[] = [];
  const max = Math.max(projects.length, repos.length, certs.length);
  for (let i = 0; i < max; i++) {
    if (projects[i])
      items.push({
        kind: 'project',
        id: `p-${projects[i].id}`,
        project: projects[i],
      });
    if (repos[i])
      items.push({ kind: 'repo', id: `r-${repos[i].id}`, repo: repos[i] });
    if (certs[i])
      items.push({ kind: 'cert', id: `c-${certs[i].id}`, cert: certs[i] });
  }
  return items;
}

export default function WorkPage() {
  const [gitHubData, setGitHubData] = useState<GitHubData | null>(null);
  const [selected, setSelected] = useState<WorkItem | null>(null);
  const [filter, setFilter] = useState<'all' | WorkItem['kind']>('all');

  useEffect(() => {
    const getGitHubData = async () => {
      try {
        const data = await fetchGitHubData('Derrick-MUGISHA');
        setGitHubData(data);
      } catch (error) {
        console.error('Failed to fetch GitHub data:', error);
      }
    };

    getGitHubData();
  }, []);

  const items = useMemo(
    () =>
      interleave(
        featuredProjects,
        gitHubData?.repositories ?? [],
        certificates,
      ),
    [gitHubData],
  );

  // Close the popout with Escape and lock page scroll while it is open
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  const counts = {
    all: items.length,
    project: items.filter((it) => it.kind === 'project').length,
    repo: items.filter((it) => it.kind === 'repo').length,
    cert: items.filter((it) => it.kind === 'cert').length,
  };
  const shown = filter === 'all' ? items : items.filter((it) => it.kind === filter);
  const FILTERS: { key: 'all' | WorkItem['kind']; label: string }[] = [
    { key: 'all', label: 'Everything' },
    { key: 'project', label: 'Projects' },
    { key: 'repo', label: 'Repositories' },
    { key: 'cert', label: 'Certificates' },
  ];
  const caption = 'flex items-start justify-between gap-3 bg-[#f4ead7] px-4 py-3 text-[#141010]';

  return (
    <div className="relative min-h-screen w-full">
      <main className="pb-24">
        <PageHead
          variant="marquee"
          index="03"
          eyebrow="Selected work"
          title="The Work"
          description="Products, open-source repositories and certificates in one wall. Open any piece to read all of it."
          study={0}
          meta={[`${featuredProjects.length} projects`, `${counts.repo || '…'} public repositories`, `${certificates.length} certificates`]}
        />

        <div className="mx-auto max-w-[1700px] px-4 md:px-8">
          {/* filter */}
          <div role="tablist" aria-label="Filter the work" className="mb-10 flex flex-wrap gap-2">
            {FILTERS.map(({ key, label }) => {
              const on = filter === key;
              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 font-art text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    on ? 'border-[#b8f55a] bg-[#b8f55a] text-[#111322]' : 'border-border text-foreground/80 hover:border-foreground/60'
                  }`}
                >
                  {label}
                  <span className={`font-mono text-[11px] tabular-nums ${on ? 'opacity-70' : 'text-muted-foreground'}`}>{counts[key]}</span>
                </button>
              );
            })}
          </div>

          {/* gallery wall: images only; the name shows on hover, the story opens on click */}
          <div className="columns-2 gap-3 space-y-3 md:columns-3 md:gap-4 md:space-y-4 xl:columns-4">
            {shown.map((item, index) => {
              const name = item.kind === 'project' ? item.project.title : item.kind === 'repo' ? item.repo.name : item.cert.title;
              const kind = item.kind === 'project' ? 'Project' : item.kind === 'repo' ? 'Repository' : 'Certificate';
              const src =
                item.kind === 'project' ? item.project.image || '/placeholder.svg' : item.kind === 'repo' ? tattoo(items.indexOf(item)).src : item.cert.image || '/placeholder.svg';
              const tall = item.kind === 'repo' ? (items.indexOf(item) % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square') : item.kind === 'cert' ? 'aspect-[4/3]' : '';
              return (
                <BlurFade key={item.id} delay={0.04 + (index % 8) * 0.04} inView>
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    aria-label={`${name} (${kind})`}
                    className="group relative block w-full break-inside-avoid overflow-hidden rounded-[1rem] bg-[#0b0b0d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8f55a]"
                  >
                    <div className={`relative overflow-hidden ${tall}`}>
                      <img
                        src={src}
                        alt=""
                        loading="lazy"
                        className={`${tall ? 'absolute inset-0 h-full w-full object-cover' : 'h-auto w-full'} ${item.kind === 'cert' ? 'object-top' : ''} transition duration-700 group-hover:scale-[1.06] group-hover:brightness-50`}
                      />
                    </div>
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#b8f55a]">{kind}</span>
                      <span className="mt-1 block font-display text-xl uppercase leading-[1.15] text-white">{name}</span>
                    </span>
                  </button>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </main>

      {/* Popout — image left, details right */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="work-popout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            style={{
              background: 'rgba(0, 0, 0, 0.75)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-[1.75rem] border border-white/15 shadow-2xl shadow-black/60"
              style={{ backgroundColor: 'rgb(10, 10, 12)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left — image */}
                <div className="relative bg-black/40 min-h-[220px] md:min-h-[420px]">
                  {selected.kind === 'project' && (
                    <img
                      src={selected.project.image || '/placeholder.svg'}
                      alt={selected.project.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  {selected.kind === 'cert' && (
                    <img
                      src={selected.cert.image || '/placeholder.svg'}
                      alt={selected.cert.title}
                      className="absolute inset-0 w-full h-full object-contain p-4"
                    />
                  )}
                  {selected.kind === 'repo' && (
                    <img
                      src={tattoo(items.indexOf(selected)).src}
                      alt=""
                      className="absolute inset-0 h-full w-full bg-[#f4ead7] object-contain p-6"
                    />
                  )}
                </div>

                {/* Right — details */}
                <div className="p-6 md:p-8 flex flex-col">
                  {selected.kind === 'project' && (
                    <>
                      <Badge className="self-start mb-3 bg-white/15 text-white border-0 text-[10px] uppercase tracking-wider">
                        <Code className="h-3 w-3 mr-1" /> Project
                      </Badge>
                      <h2 className="mb-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] uppercase leading-[1.2] text-white">
                        {selected.project.title}
                      </h2>
                      <p className="text-white/70 leading-relaxed mb-5">
                        {selected.project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {selected.project.technologies?.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="text-white/80 border-white/25 bg-white/5"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-auto flex flex-wrap gap-3">
                        <Button
                          asChild
                          variant="outline"
                          className="gap-2 text-white border-white/20 hover:bg-white/10"
                        >
                          <a
                            href={selected.project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="h-4 w-4" /> Code
                          </a>
                        </Button>
                        <Button
                          asChild
                          className="gap-2 bg-white text-black hover:bg-white/90"
                        >
                          <a
                            href={selected.project.demoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-4 w-4" /> Live Demo
                          </a>
                        </Button>
                        <Button
                          asChild
                          variant="ghost"
                          className="text-white/70 hover:text-white hover:bg-white/10"
                        >
                          <Link href={`/project/${selected.project.id}`}>
                            View Details
                          </Link>
                        </Button>
                      </div>
                    </>
                  )}

                  {selected.kind === 'cert' && (
                    <>
                      <Badge className="self-start mb-3 bg-white/15 text-white border-0 text-[10px] uppercase tracking-wider">
                        <Award className="h-3 w-3 mr-1" /> Certificate
                      </Badge>
                      <h2 className="mb-1 font-display text-[clamp(1.6rem,3vw,2.4rem)] uppercase leading-[1.2] text-white">
                        {selected.cert.title}
                      </h2>
                      <p className="text-white/60 mb-5">
                        Issued by {selected.cert.issuer} · {selected.cert.date}
                      </p>
                      <h4 className="text-sm font-medium text-white/70 mb-2">
                        Skills
                      </h4>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {selected.cert.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="text-white/80 border-white/25 bg-white/5"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-auto">
                        <Button
                          asChild
                          className="gap-2 bg-white text-black hover:bg-white/90"
                        >
                          <a
                            href={selected.cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-4 w-4" /> View
                            Certificate
                          </a>
                        </Button>
                      </div>
                    </>
                  )}

                  {selected.kind === 'repo' && (
                    <>
                      <Badge className="self-start mb-3 bg-white/15 text-white border-0 text-[10px] uppercase tracking-wider">
                        <Github className="h-3 w-3 mr-1" /> GitHub Repository
                      </Badge>
                      <h2 className="mb-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] uppercase leading-[1.2] text-white">
                        {selected.repo.name}
                      </h2>
                      <p className="text-white/70 leading-relaxed mb-5">
                        {selected.repo.description || 'No description provided'}
                      </p>
                      {selected.repo.topics.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-5">
                          {selected.repo.topics.map((topic) => (
                            <Badge
                              key={topic}
                              variant="outline"
                              className="text-white/80 border-white/25 bg-white/5"
                            >
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center gap-5 text-white/60 text-sm mb-6">
                        <span className="flex items-center gap-1.5">
                          <Star className="h-4 w-4" /> {selected.repo.stars}{' '}
                          stars
                        </span>
                        <span className="flex items-center gap-1.5">
                          <GitFork className="h-4 w-4" /> {selected.repo.forks}{' '}
                          forks
                        </span>
                      </div>
                      <div className="mt-auto">
                        <Button
                          asChild
                          className="gap-2 bg-white text-black hover:bg-white/90"
                        >
                          <a
                            href={selected.repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-4 w-4" /> View Repository
                          </a>
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <FooterSection />
    </div>
  );
}
