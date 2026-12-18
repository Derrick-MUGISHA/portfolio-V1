export interface Repository {
  id: string;
  name: string;
  description: string | null;
  url: string;
  stars: number;
  forks: number;
  topics: string[];
  defaultBranch: string;
  updatedAt: string;
}

export interface GitHubData {
  username: string;
  totals: { publicRepos: number; originalRepos: number; stars: number; forks: number };
  repositories: Repository[];
}
