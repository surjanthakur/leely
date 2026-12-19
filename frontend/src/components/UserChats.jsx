import { useSearch } from '../features/search/SearchContext.js';

export default function UserChats() {
  const { allChats, isLoading } = useSearch();

  // Each item represents one search session.
  const chats = Array.isArray(allChats) ? allChats : [];

  // Total number of articles across every search session.
  const totalArticles = chats.reduce((total, chat) => {
    return total + (Array.isArray(chat?.results) ? chat.results.length : 0);
  }, 0);

  // Convert score from 0–1 into a percentage.
  const formatScore = (score) => {
    const value = Number(score);

    if (!Number.isFinite(value)) return '—';

    return `${(Math.min(1, Math.max(0, value)) * 100).toFixed(2)}%`;
  };

  // Format the search creation date.
  const formatDate = (date) => {
    if (!date) return 'Unknown date';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return 'Unknown date';

    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(parsedDate);
  };

  // Support both normal URLs and Markdown-style links.
  const getSafeUrl = (value) => {
    if (typeof value !== 'string') return null;

    const markdownMatch = value.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    const candidate = markdownMatch ? markdownMatch[2] : value.trim();

    try {
      const url = new URL(candidate);

      if (url.protocol === 'http:' || url.protocol === 'https:') {
        return url.href;
      }

      return null;
    } catch {
      return null;
    }
  };

  // Shared selection highlight styles (applies to all descendant text)
  const selectionClasses =
    'selection:bg-yellow-200 selection:text-black dark:selection:bg-yellow-400 dark:selection:text-black';

  if (isLoading) {
    return (
      <section className={`space-y-6 ${selectionClasses}`}>
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-2xl border border-slate-300 bg-white/80 p-6 shadow-[4px_4px_0_rgba(0,0,0,0.08)] dark:border-slate-700 dark:bg-black dark:shadow-[4px_4px_0_rgba(255,255,255,0.06)]"
          >
            <div className="mb-4 h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="mb-2 h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
            <div className="mb-6 h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="h-36 rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="h-36 rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </section>
    );
  }

  if (chats.length === 0) {
    return (
      <section
        className={`flex min-h-64 flex-col items-center justify-center rounded-2xl border border-slate-300 bg-white/70 px-6 py-12 text-center shadow-[4px_4px_0_rgba(0,0,0,0.06)] dark:border-slate-700 dark:bg-black dark:shadow-[4px_4px_0_rgba(255,255,255,0.06)] ${selectionClasses}`}
      >
        <span className="mb-4 text-4xl">📚</span>

        <h2 className="font-serif text-2xl text-slate-900 dark:text-white">
          Your reading shelf is empty
        </h2>

        <p className="mt-2 max-w-md font-mono text-sm leading-6 text-slate-500 dark:text-slate-400">
          Search for something you're curious about and your articles will appear here.
        </p>
      </section>
    );
  }

  return (
    <section className={`space-y-8 ${selectionClasses}`}>
      {/* Library heading */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            Your library
          </p>

          <h2 className="font-serif text-3xl text-slate-950 dark:text-white">
            Your reading shelf.
          </h2>

          <p className="mt-2 font-mono text-sm text-slate-500 dark:text-slate-400">
            Your saved discoveries, all in one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-slate-300 bg-white px-4 py-2 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            {chats.length} {chats.length === 1 ? 'SEARCH' : 'SEARCHES'}
          </span>

          <span className="rounded-full border border-slate-300 bg-white px-4 py-2 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            {totalArticles} {totalArticles === 1 ? 'ARTICLE' : 'ARTICLES'}
          </span>
        </div>
      </div>

      {/* Search sessions */}
      <div className="space-y-8">
        {chats.map((chat, chatIndex) => {
          const results = Array.isArray(chat?.results) ? chat.results : [];

          return (
            <article
              key={`${chatIndex}`}
              className="overflow-hidden rounded-2xl border border-slate-300 bg-white/80 shadow-[4px_4px_0_rgba(0,0,0,0.06)] dark:border-slate-700 dark:bg-black dark:shadow-[4px_4px_0_rgba(255,255,255,0.06)]"
            >
              {/* Search session header */}
              <div className="border-b border-slate-200 bg-[#f7faff] p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-950">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-lg border border-black bg-[#b9f45b] px-3 py-1.5 font-mono text-xs font-bold text-black dark:border-[#b9f45b]">
                    SEARCH #{String(chatIndex + 1).padStart(2, '0')}
                  </span>

                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {formatDate(chat.createdAt)}
                  </span>
                </div>

                <h3 className="font-serif text-xl leading-snug text-slate-950 sm:text-2xl dark:text-white">
                  {chat.query || 'Untitled search'}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-semibold text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    {chat.reasoning || 'Default reasoning'}
                  </span>

                  <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    {results.length} {results.length === 1 ? 'RESULT' : 'RESULTS'}
                  </span>

                  {Array.isArray(chat.results_from) &&
                    chat.results_from.map((source, sourceIndex) => (
                      <span
                        key={`${source}-${sourceIndex}`}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
                      >
                        {source}
                      </span>
                    ))}
                </div>
              </div>

              {/* Articles belonging to this search */}
              <div className="p-5 sm:p-6">
                {results.length === 0 ? (
                  <p className="py-6 text-center font-mono text-sm text-slate-500 dark:text-slate-400">
                    No articles were found for this search.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {results.map((article, articleIndex) => {
                      const articleUrl = getSafeUrl(article?.link);

                      return (
                        <div
                          key={`${articleIndex}`}
                          className="group flex flex-col rounded-2xl border border-slate-200 bg-[#f7faff] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-black hover:shadow-[4px_5px_0_rgba(0,0,0,0.10)] dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-400 dark:hover:shadow-[4px_5px_0_rgba(255,255,255,0.08)]"
                        >
                          {/* Article top section */}
                          <div className="mb-4 flex items-center justify-between gap-3">
                            <span className="rounded-lg border border-black bg-[#b9f45b] px-3 py-1.5 font-mono text-xs font-bold text-black dark:border-[#b9f45b]">
                              #{String(articleIndex + 1).padStart(2, '0')}
                            </span>

                            <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-bold text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
                              good score:&nbsp;{formatScore(article?.score)}
                            </span>
                          </div>

                          {/* Article title */}
                          <h4 className="font-serif text-lg leading-snug text-slate-950 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                            {article?.title || 'Untitled article'}
                          </h4>

                          {/* Article description */}
                          <p className="mt-3 line-clamp-4 font-mono text-sm leading-6 text-slate-500 dark:text-slate-400">
                            {article?.about || 'No description available for this article.'}
                          </p>

                          {/* Article metadata */}
                          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                            <div className="min-w-0">
                              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                Published in
                              </p>

                              <p className="mt-1 truncate font-mono text-sm font-medium text-slate-700 dark:text-slate-200">
                                {article?.published_in || 'Unknown source'}
                              </p>
                            </div>

                            {articleUrl && (
                              <a
                                href={articleUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button shrink-0"
                              >
                                Read article
                                <span aria-hidden="true"> ↗</span>
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
