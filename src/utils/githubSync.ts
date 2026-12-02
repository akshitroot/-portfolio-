import type { GitHubRepoSummary } from './portfolioLogic';

const CACHE_KEY = 'akshit_root_github_repos_v2';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PAGES = 3;

interface CachedReposPayload {
  timestamp: number;
  repos: GitHubRepoSummary[];
}

function readCachedRepos(): GitHubRepoSummary[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedReposPayload;
    if (
      !parsed ||
      !Array.isArray(parsed.repos) ||
      Date.now() - parsed.timestamp > CACHE_TTL_MS
    ) {
      return null;
    }
    return parsed.repos;
  } catch {
    return null;
  }
}

function writeCachedRepos(repos: GitHubRepoSummary[]): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: CachedReposPayload = {
      timestamp: Date.now(),
      repos,
    };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

function parseNextLink(linkHeader: string | null): string | null {
  if (!linkHeader) return null;
  const parts = linkHeader.split(',');
  for (const part of parts) {
    const match = part.match(/<([^>]+)>;\s*rel="next"/);
    if (match && match[1]) {
      return match[1];
    }
  }
  return null;
}

export interface GitHubFetchResult {
  repos: GitHubRepoSummary[];
  source: 'cache' | 'network' | 'fallback';
}

export async function fetchPublicGitHubRepos(
  initialEndpoint: string,
  signal?: AbortSignal,
): Promise<GitHubFetchResult> {
  const cached = readCachedRepos();
  if (cached) {
    return { repos: cached, source: 'cache' };
  }

  const allRepos: GitHubRepoSummary[] = [];
  let nextUrl: string | null = initialEndpoint;
  let pageCount = 0;

  try {
    while (nextUrl && pageCount < MAX_PAGES) {
      const response = await fetch(nextUrl, {
        method: 'GET',
        headers: {
          Accept: 'application/vnd.github+json',
        },
        signal,
      });

      if (!response.ok) {
        // Rate limit (403) or API error -> fallback cleanly to curated config
        return { repos: [], source: 'fallback' };
      }

      const pageData = (await response.json()) as unknown;
      if (!Array.isArray(pageData)) {
        return { repos: [], source: 'fallback' };
      }

      for (const item of pageData) {
        if (item && typeof item === 'object' && typeof item.name === 'string') {
          allRepos.push({
            name: item.name,
            html_url: String(item.html_url ?? ''),
            description:
              typeof item.description === 'string' ? item.description : null,
            language: typeof item.language === 'string' ? item.language : null,
            topics: Array.isArray(item.topics)
              ? item.topics.filter((t: unknown): t is string => typeof t === 'string')
              : [],
            homepage: typeof item.homepage === 'string' ? item.homepage : null,
            fork: Boolean(item.fork),
            archived: Boolean(item.archived),
            stargazers_count: Number(item.stargazers_count ?? 0),
            forks_count: Number(item.forks_count ?? 0),
            updated_at: String(item.updated_at ?? ''),
          });
        }
      }

      nextUrl = parseNextLink(response.headers.get('Link'));
      pageCount += 1;
    }

    writeCachedRepos(allRepos);
    return { repos: allRepos, source: 'network' };
  } catch {
    return { repos: [], source: 'fallback' };
  }
}
