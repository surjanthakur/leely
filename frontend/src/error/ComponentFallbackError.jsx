import { ArrowsRotate, AlertTriangle2 } from 'reicon-react';

// display error UI to client if componentRenderError occur
export default function ComponentFallbackError({ error, resetErrorBoundary }) {
  const message = error?.message || 'This section failed to load. Please try again.';

  return (
    <div
      role="alert"
      className="mx-auto flex min-h-64 w-full max-w-xl flex-col items-center justify-center gap-4 rounded-2xl border border-red-200 bg-white p-8 text-center shadow-[4px_4px_0_rgba(0,0,0,0.06)] dark:border-red-900 dark:bg-neutral-950 dark:shadow-[4px_4px_0_rgba(255,255,255,0.06)]"
    >
      {/* user friendly message */}
      <div className="flex items-center gap-2">
        <AlertTriangle2 weight="Filled" className="text-red-500" size={30} />
        <h2 className="font-serif text-2xl text-slate-950 dark:text-white">Something went wrong</h2>
      </div>

      {/* raw user specific message */}
      <p className="font-mono text-sm leading-6 text-orange-600 dark:text-orange-400">{message}</p>

      {/* re-render component again */}
      <button
        type="button"
        onClick={resetErrorBoundary}
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        <ArrowsRotate size={18} />
        Try again
      </button>
    </div>
  );
}
