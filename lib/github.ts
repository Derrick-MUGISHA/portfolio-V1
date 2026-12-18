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
  const repos: GitHubRepository[] = [];
  for (let page = 1; ; page++) {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=full_name&per_page=100&page=${page}`,
    );
    if (!response.ok) throw new Error(`GitHub repository request failed (${response.status})`);
    const batch: GitHubRepository[] = await response.json();
    repos.push(...batch);
    if (batch.length < 100) break;
  }

  const projects = repos
    .filter((repo) => !repo.fork && repo.name.toLowerCase() !== username.toLowerCase())
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  return {
    username,
    totals: {
      publicRepos: repos.length,
      originalRepos: projects.length,
      stars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      forks: repos.reduce((sum, repo) => sum + repo.forks_count, 0),
    },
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
