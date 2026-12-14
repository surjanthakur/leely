import { useSearch } from '../features/indexfeatures';

export default function UserChats() {
  const { allChats, isLoading } = useSearch();

  const chats = Array.isArray(allChats) ? allChats : [];

  // Convert score from 0–1 into a percentage.
  const formatScore = (score) => {
    const value = Number(score);

    if (!Number.isFinite(value)) return '—';

    return `${(Math.min(1, Math.max(0, value)) * 100).toFixed(2)}%`;
  };

  if (isLoading) {
    return (
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-2xl border border-slate-300 bg-white/80 p-6 shadow-[4px_4px_0_rgba(0,0,0,0.08)]"
          >
            <div className="mb-4 h-5 w-3/4 rounded bg-slate-200" />
            <div className="mb-2 h-3 w-full rounded bg-slate-200" />
            <div className="mb-6 h-3 w-2/3 rounded bg-slate-200" />
            <div className="h-8 w-24 rounded bg-slate-200" />
          </div>
        ))}
      </section>
    );
  }

  if (chats.length === 0) {
    return (
      <section className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-slate-300 bg-white/70 px-6 py-12 text-center shadow-[4px_4px_0_rgba(0,0,0,0.06)]">
        <span className="mb-4 text-4xl">📚</span>

        <h2 className="font-serif text-2xl text-slate-900">Your reading shelf is empty</h2>

        <p className="mt-2 max-w-md font-mono text-sm leading-6 text-slate-500">
          Search for something you're curious about and your articles will appear here.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      {/* Section heading */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            Your library
          </p>

          <h2 className="font-serif text-3xl text-slate-950">Your reading shelf.</h2>

          <p className="mt-2 font-mono text-sm text-slate-500">
            Your saved discoveries, all in one place.
          </p>
        </div>

        <span className="rounded-full border border-slate-300 bg-white px-4 py-2 font-mono text-xs text-slate-600">
          {chats.length} {chats.length === 1 ? 'ARTICLE' : 'ARTICLES'}
        </span>
      </div>

      {/* Article cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {chats.map((chat, index) => (
          <article
            key={chat.id ?? chat.link ?? index}
            className="group flex flex-col rounded-2xl border border-slate-300 bg-[#f7faff] p-6 shadow-[4px_4px_0_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-black hover:shadow-[5px_6px_0_rgba(0,0,0,0.12)]"
          >
            {/* Card top section */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="rounded-lg border border-black bg-[#b9f45b] px-3 py-1.5 font-mono text-xs font-bold text-black">
                #{String(index + 1).padStart(2, '0')}
              </span>

              <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-bold text-blue-700">
                {formatScore(chat.score)}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-serif text-xl leading-snug text-slate-950 transition-colors group-hover:text-blue-700">
              {chat.title || 'Untitled article'}
            </h3>

            {/* About */}
            <p className="mt-3 line-clamp-3 font-mono text-sm leading-6 text-slate-500">
              {chat.about || 'No description available for this article.'}
            </p>

            {/* Metadata */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Published in
                </p>

                <p className="mt-1 truncate font-mono text-sm font-medium text-slate-700">
                  {chat.published_in || 'Unknown source'}
                </p>
              </div>

              {/* Article link */}
              {chat.link && (
                <a
                  href={chat.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-blue-700 bg-blue-600 px-4 py-2 font-mono text-xs font-bold text-white shadow-[2px_3px_0_#172554] transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[3px_4px_0_#172554] active:translate-y-0 active:shadow-none"
                >
                  Read article
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
