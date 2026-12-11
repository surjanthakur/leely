import OptionFieldsSection from '../features/search/components/OptionFieldsSection.jsx';
import OptionFieldsButton from '../features/search/components/OptionFieldsButton.jsx';
import {
  MAX_RESULTS_OPTIONS,
  SEARCH_DEPTH_OPTIONS,
  INCLUDE_DOMAINS_OPTIONS,
} from '../features/search/constants.js';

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
    <div
      role="dialog"
      aria-modal="false"
      aria-hidden={!isOpen}
      aria-label="Search filters"
      className={`absolute bottom-full left-0 z-50 mb-4 max-h-[80vh] w-150 overflow-y-auto rounded-3xl border-none bg-neutral-100 p-6 shadow-xl transition-opacity duration-200 ease-out dark:border-neutral-800 dark:bg-neutral-900 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* ── Close button ───────────────────────────────────────── */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close filters"
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-black dark:hover:bg-neutral-800 dark:hover:text-white"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <div className="flex flex-col gap-8 pt-2">
        <OptionFieldsSection title="Max results">
          {MAX_RESULTS_OPTIONS.map((val) => (
            <OptionFieldsButton
              key={val}
              label={val.toString()}
              isActive={maxResults === val}
              onClick={() => setMaxResults(val)}
            />
          ))}
        </OptionFieldsSection>

        <OptionFieldsSection title="Reasoning effort">
          {SEARCH_DEPTH_OPTIONS.map((opt) => (
            <OptionFieldsButton
              key={opt.value}
              label={opt.label}
              isActive={searchDepth === opt.value}
              onClick={() => setSearchDepth(opt.value)}
            />
          ))}
        </OptionFieldsSection>

        <OptionFieldsSection title="Search from">
          {INCLUDE_DOMAINS_OPTIONS.map((opt) => (
            <OptionFieldsButton
              key={opt.domain}
              label={opt.name}
              isActive={includeDomains.includes(opt.domain)}
              onClick={() => toggleDomain(opt.domain)}
            />
          ))}
        </OptionFieldsSection>
      </div>
    </div>
  );
}

export default FiltersWindow;
