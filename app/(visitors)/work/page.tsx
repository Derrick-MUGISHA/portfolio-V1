'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import FooterSection from '@/app/(visitors)/components/sections/FooterSection';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Code,
  Star,
  GitFork,
  Award,
  X,
} from 'lucide-react';
import { Button } from '@/app/(visitors)/components/ui/button';
import { Badge } from '@/app/(visitors)/components/ui/badge';
import { BlurFade } from '@/components/ui/blur-fade';
import { fetchGitHubData } from '@/lib/github';
import type { GitHubData, Repository } from '@/types/github';
import { DemoOne } from '@/app/(visitors)/components/Newbg';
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

  return (
    <div className="relative min-h-screen w-full">
      {/* Full Screen Background */}
      <div className="fixed inset-0 w-full h-full -z-10 brightness-[1.6]">
        <DemoOne />
      </div>

      <main className="pt-28 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-16 text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                My Work
              </h1>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                A showcase of my projects, open-source contributions, and
                professional achievements all in one place. Click anything to
                see the full story.
                <span className="block mt-2 text-green-500 font-mono text-base">
                  {`// Code is like humor. When you have to explain it, it's bad.`}
                </span>
              </p>
            </motion.div>

            {/* Mixed blur-fade grid */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {items.map((item, index) => (
                <BlurFade key={item.id} delay={0.1 + (index % 9) * 0.06} inView>
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="group block w-full break-inside-avoid text-left rounded-xl overflow-hidden border border-white/10 bg-black/60 hover:border-white/30 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white/40"
                  >
                    {item.kind === 'project' && (
                      <div className="relative">
                        <img
                          src={item.project.image || '/placeholder.svg'}
                          alt={item.project.title}
                          className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <Badge className="mb-2 bg-white/15 text-white border-0 text-[10px] uppercase tracking-wider">
                            <Code className="h-3 w-3 mr-1" /> Project
                          </Badge>
                          <h3 className="text-white font-bold leading-tight">
                            {item.project.title}
                          </h3>
                        </div>
                      </div>
                    )}

                    {item.kind === 'cert' && (
                      <div className="relative">
                        <img
                          src={item.cert.image || '/placeholder.svg'}
                          alt={item.cert.title}
                          className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <Badge className="mb-2 bg-white/15 text-white border-0 text-[10px] uppercase tracking-wider">
                            <Award className="h-3 w-3 mr-1" /> Certificate
                          </Badge>
                          <h3 className="text-white font-bold leading-tight">
                            {item.cert.title}
                          </h3>
                          <p className="text-white/60 text-xs mt-0.5">
                            {item.cert.issuer} · {item.cert.date}
                          </p>
                        </div>
                      </div>
                    )}

                    {item.kind === 'repo' && (
                      <div className="p-5">
                        <Badge className="mb-3 bg-white/15 text-white border-0 text-[10px] uppercase tracking-wider">
                          <Github className="h-3 w-3 mr-1" /> GitHub
                        </Badge>
                        <h3 className="text-white font-bold leading-tight mb-1.5">
                          {item.repo.name}
                        </h3>
                        <p className="text-white/60 text-sm line-clamp-2 mb-4">
                          {item.repo.description || 'No description provided'}
                        </p>
                        <div className="flex items-center gap-4 text-white/50 text-xs">
                          <span className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5" /> {item.repo.stars}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5" />{' '}
                            {item.repo.forks}
                          </span>
                        </div>
                      </div>
                    )}
                  </button>
                </BlurFade>
              ))}
            </div>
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
              className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 shadow-2xl shadow-black/60"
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
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white/30">
                      <Github className="h-24 w-24" />
                      <span className="font-mono text-sm">
                        {selected.repo.defaultBranch}
                      </span>
                    </div>
                  )}
                </div>

                {/* Right — details */}
                <div className="p-6 md:p-8 flex flex-col">
                  {selected.kind === 'project' && (
                    <>
                      <Badge className="self-start mb-3 bg-white/15 text-white border-0 text-[10px] uppercase tracking-wider">
                        <Code className="h-3 w-3 mr-1" /> Project
                      </Badge>
                      <h2 className="text-2xl font-bold text-white mb-3">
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
                      <h2 className="text-2xl font-bold text-white mb-1">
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
                      <h2 className="text-2xl font-bold text-white mb-3">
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
