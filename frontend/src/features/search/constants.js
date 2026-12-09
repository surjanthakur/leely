// constants.js
export const MAX_RESULTS_KEY = 'leely_max_results';
export const SEARCH_DEPTH_KEY = 'leely_search_depth';

export const MAX_RESULTS_OPTIONS = [3, 5, 7, 10];
export const DEFAULT_MAX_RESULTS = 5;

export const SEARCH_DEPTH_OPTIONS = [
  { value: 'ultra-fast', label: 'ultra-fast', hint: 'Fastest possible, minimal crawl' },
  { value: 'basic', label: 'basic', hint: 'Balanced crawl for general topics' },
  { value: 'advanced', label: 'advance', hint: 'Deep crawl, best quality, slowest' },
];
export const DEFAULT_SEARCH_DEPTH = 'fast';

export const INCLUDE_DOMAINS_OPTIONS = [
  { domain: 'medium.com', name: 'medium' },
  { domain: 'x.com', name: 'x/twitter' },
  { domain: 'reddit.com', name: 'reddit' },
  { domain: 'scholar.google.com', name: 'googleScholar' },
  { domain: 'news.ycombinator.com', name: 'hacker news' },
];

// Local storage helpers
export function getStoredMaxResults() {
  try {
    const stored = Number(localStorage.getItem(MAX_RESULTS_KEY));
    return MAX_RESULTS_OPTIONS.includes(stored) ? stored : DEFAULT_MAX_RESULTS;
  } catch {
    return DEFAULT_MAX_RESULTS;
  }
}

export function getStoredSearchDepth() {
  try {
    const stored = localStorage.getItem(SEARCH_DEPTH_KEY);
    return SEARCH_DEPTH_OPTIONS.some((option) => option.value === stored)
      ? stored
      : DEFAULT_SEARCH_DEPTH;
  } catch {
    return DEFAULT_SEARCH_DEPTH;
  }
}
