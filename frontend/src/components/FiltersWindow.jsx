import { AnimatePresence, motion } from 'motion/react';
import { X } from 'reicon-react';

import {
  MAX_RESULTS_OPTIONS,
  SEARCH_DEPTH_OPTIONS,
  INCLUDE_DOMAINS_OPTIONS,
} from '../features/search/constants.js';

function FilterSection({ title, description, children }) {
  return (
    <section className="min-w-0">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h3>

        {description && (
          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">{children}</div>
    </section>
  );
}

function FilterOption({ label, isActive, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`
        rounded-xl border px-3 py-2 sm:px-3.5
        text-sm font-medium
        transition-all duration-200
        ${
          isActive
            ? 'border-[#2450e8] bg-[#2450e8] text-white shadow-[0_3px_10px_rgba(36,80,232,0.16)]'
            : 'border-slate-200 bg-white text-slate-600 hover:border-[#a8ccff] hover:bg-[#f3f8ff] dark:border-dotted dark:border-slate-500 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-slate-400 dark:hover:bg-slate-700'
        }
      `}
    >
      {label}
    </button>
  );
}

function FiltersWindow({
  isOpen,
  onClose,
  maxResults,
  setMaxResults,
  searchDepth,
  setSearchDepth,
  includeDomains,
  toggleDomain,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="Search filters"
          initial={{
            opacity: 0,
            y: 12,
            x: '-50%',
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            y: 0,
            x: '-50%',
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: 8,
            x: '-50%',
            scale: 0.97,
            transition: {
              duration: 0.13,
              ease: [0.4, 0, 1, 1],
            },
          }}
          transition={{
            duration: 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ transformOrigin: 'bottom center' }}
          className="
            absolute bottom-full left-1/2 z-50 mb-3

            w-[calc(100vw-1rem)]
            sm:w-[min(52rem,calc(100vw-2rem))]

            max-h-[65dvh]
            sm:max-h-[min(70dvh,36rem)]

            overflow-y-auto overscroll-contain

            rounded-2xl sm:rounded-3xl
            border border-slate-200/80
            bg-white

            p-4 sm:p-6

            shadow-[0_16px_50px_rgba(38,78,150,0.14)]

            dark:border-none
            dark:bg-neutral-900
            dark:shadow-[0_16px_50px_rgba(0,0,0,0.3)]

            backdrop-blur-3xl
          "
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="
              absolute right-3 top-3 sm:right-5 sm:top-5

              flex h-9 w-9 items-center justify-center
              rounded-full

              text-slate-500
              transition-colors duration-200

              hover:bg-[#edf5ff]
              hover:text-[#2450e8]

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#2450e8]

              dark:text-slate-400
              dark:hover:bg-slate-800
              dark:hover:text-white
            "
          >
            <X size={19} strokeWidth={1.8} />
          </button>

          {/* Header */}
          <div className="mb-5 sm:mb-6 pr-10">
            <h2
              className="
                font-serif
                text-2xl sm:text-3xl
                font-medium
                tracking-tight
                text-slate-900
                dark:text-white
              "
            >
              Search filters
            </h2>

            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Fine-tune your search and discover better reads.
            </p>
          </div>

          {/* Filter sections */}
          <div
            className="
            grid grid-cols-1
            gap-5
            sm:grid-cols-2
            sm:gap-x-8 sm:gap-y-6
          "
          >
            {/* Max results */}
            <FilterSection title="Max results" description="How many articles should Leely find?">
              {MAX_RESULTS_OPTIONS.map((val) => (
                <FilterOption
                  key={val}
                  label={val.toString()}
                  isActive={maxResults === val}
                  onClick={() => setMaxResults(val)}
                />
              ))}
            </FilterSection>

            {/* Reasoning effort */}
            <FilterSection
              title="Reasoning effort"
              description="Choose how deeply Leely explores your topic."
            >
              {SEARCH_DEPTH_OPTIONS.map((opt) => (
                <FilterOption
                  key={opt.value}
                  label={opt.label}
                  isActive={searchDepth === opt.value}
                  onClick={() => setSearchDepth(opt.value)}
                />
              ))}
            </FilterSection>

            {/* Search domains */}
            <div
              className="
              sm:col-span-2
              border-t border-slate-100
              pt-5
              dark:border-slate-800
            "
            >
              <FilterSection
                title="Search from"
                description="Select the websites you'd like Leely to explore."
              >
                {INCLUDE_DOMAINS_OPTIONS.map((opt) => (
                  <FilterOption
                    key={opt.domain}
                    label={opt.name}
                    isActive={includeDomains.includes(opt.domain)}
                    onClick={() => toggleDomain(opt.domain)}
                  />
                ))}
              </FilterSection>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FiltersWindow;
