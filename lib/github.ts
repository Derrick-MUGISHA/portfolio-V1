import type { GitHubData } from '@/types/github';

interface GitHubRepository {
  id: number;
  fork: boolean;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  default_branch: string;
  updated_at: string;
}

export async function fetchGitHubData(username: string): Promise<GitHubData> {
  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&per_page=100`,
  );
  if (!response.ok) {
    throw new Error(`GitHub repository request failed (${response.status})`);
  }

  const repos: GitHubRepository[] = await response.json();
  const projects = repos
    .filter((repo) => !repo.fork && repo.name.toLowerCase() !== username.toLowerCase())
    .slice(0, 10);
  return {
    username,
    repositories: projects.map((repo) => ({
      id: String(repo.id),
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      topics: repo.topics ?? [],
      defaultBranch: repo.default_branch,
      updatedAt: repo.updated_at,
    })),
  };
}
