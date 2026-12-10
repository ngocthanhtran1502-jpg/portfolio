export type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
};

type CachedRepos = {
  timestamp: number;
  data: GitHubRepo[];
};

const CACHE_TTL_MS = 10 * 60 * 1000;

export async function fetchUserRepos(username: string): Promise<GitHubRepo[]> {
  const cacheKey = `gh_repos_${username}`;

  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedRepos;
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          return parsed.data;
        }
      }
    } catch {
      // Bỏ qua nếu bộ nhớ đệm bị lỗi định dạng
    }
  }

  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
    {
      headers: { Accept: "application/vnd.github+json" },
    }
  );

  if (!res.ok) {
    throw new Error(`GitHub API trả về mã lỗi ${res.status}`);
  }

  const repos = (await res.json()) as GitHubRepo[];

  if (typeof window !== "undefined") {
    try {
      const payload: CachedRepos = { timestamp: Date.now(), data: repos };
      window.localStorage.setItem(cacheKey, JSON.stringify(payload));
    } catch {
      // Bỏ qua nếu đầy dung lượng localStorage
    }
  }

  return repos;
}