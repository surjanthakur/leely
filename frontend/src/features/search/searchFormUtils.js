const MAX_RESULTS_OPTIONS = [3, 5, 10];

const SEARCH_DEPTH_OPTIONS = [
  { value: 'ultra-fast', label: 'Ultra-fast', hint: 'Fastest possible, minimal crawl' },
  { value: 'basic', label: 'Basic', hint: 'Balanced crawl for general topics' },
  { value: 'advanced', label: 'Advanced', hint: 'Deep crawl, best quality, slowest' },
];

const INCLUDE_DOMAINS_OPTIONS = [
  { domain: 'medium.com', name: 'medium' },
  { domain: 'x.com', name: 'x/twitter' },
  { domain: 'reddit.com', name: 'reddit' },
];

const MAX_RESULTS_KEY = 'leely_max_results';
const SEARCH_DEPTH_KEY = 'leely_search_depth';

const DEFAULT_MAX_RESULTS = 5;
const DEFAULT_SEARCH_DEPTH = 'fast';

function getStoredMaxResults() {
  try {
    const stored = Number(localStorage.getItem(MAX_RESULTS_KEY));
    return MAX_RESULTS_OPTIONS.includes(stored) ? stored : DEFAULT_MAX_RESULTS;
  } catch {
    return DEFAULT_MAX_RESULTS;
  }
}

function getStoredSearchDepth() {
  try {
    const stored = localStorage.getItem(SEARCH_DEPTH_KEY);
    return SEARCH_DEPTH_OPTIONS.some((option) => option.value === stored)
      ? stored
      : DEFAULT_SEARCH_DEPTH;
  } catch {
    return DEFAULT_SEARCH_DEPTH;
  }
}

export {
  MAX_RESULTS_KEY,
  MAX_RESULTS_OPTIONS,
  SEARCH_DEPTH_KEY,
  SEARCH_DEPTH_OPTIONS,
  DEFAULT_SEARCH_DEPTH,
  DEFAULT_MAX_RESULTS,
  INCLUDE_DOMAINS_OPTIONS,
  getStoredMaxResults,
  getStoredSearchDepth,
};
