import { useState, useEffect } from 'react';

const CACHE_KEY = 'mahmoudverse_gh_repos_v1';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

/**
 * Fetches public repository metadata once for the tools account with
 * sessionStorage caching and graceful silent fallback when offline/rate-limited.
 */
export function useGitHubRepos(username = 'mahmoudm333s7-cmd') {
  const [reposByName, setReposByName] = useState({});

  useEffect(() => {
    if (typeof window === 'undefined' || !username) return undefined;

    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw);
        if (cached && cached.username === username && Date.now() - cached.ts < CACHE_TTL_MS && cached.data) {
          setReposByName(cached.data);
          return undefined;
        }
      }
    } catch {
      // Ignore cache read failures.
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);

    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((list) => {
        if (!Array.isArray(list)) return;
        const map = {};
        list.forEach((repo) => {
          if (repo && repo.name) {
            map[repo.name.toLowerCase()] = {
              stars: Number(repo.stargazers_count || 0),
              pushedAt: repo.pushed_at || repo.updated_at || '',
              language: repo.language || '',
              license: repo.license?.spdx_id || '',
            };
          }
        });
        setReposByName(map);
        try {
          window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ username, ts: Date.now(), data: map }));
        } catch {
          // Ignore storage quota errors.
        }
      })
      .catch(() => {
        // Silent fallback: cards still render static verified tags & test counts.
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [username]);

  return reposByName;
}
