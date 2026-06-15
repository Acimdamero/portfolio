import { GITHUB_USERNAME } from "@/data/projects";

/** Repos excluded from public portfolio display (personal / test / profile). */
const EXCLUDED_REPOS = new Set(["Acimdamero", "Tester1cobacodingipad", "Popo"]);

export type GitHubRepo = {
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  isFork: boolean;
};

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`,
    {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: { revalidate: 3600 },
    },
  );

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`);
  }

  const data = await res.json();

  return data
    .filter(
      (repo: { name: string; private?: boolean }) =>
        !repo.private && !EXCLUDED_REPOS.has(repo.name),
    )
    .map(
      (repo: {
        name: string;
        full_name: string;
        description: string | null;
        html_url: string;
        homepage: string | null;
        language: string | null;
        stargazers_count: number;
        forks_count: number;
        updated_at: string;
        fork: boolean;
      }) => ({
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description,
        url: repo.html_url,
        homepage: repo.homepage || null,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
        isFork: repo.fork,
      }),
    );
}
