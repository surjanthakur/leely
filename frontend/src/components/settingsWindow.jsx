import { AnimatePresence, motion } from 'motion/react';
import { X } from 'reicon-react';
import useThemeContext from '../context/useThemeContext.js';

export default function SettingsPopupWindow({ isSettingsOpen, setSettingsWindow }) {
  const { theme, setTheme } = useThemeContext();

  return (
    <AnimatePresence>
      {isSettingsOpen && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="Settings"
          initial={{
            opacity: 0,
            y: 12,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: 8,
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
          style={{ transformOrigin: 'bottom left' }}
          className="
            absolute bottom-full left-0 z-50 mb-3
            w-[min(26rem,calc(100vw-2rem))]
            max-h-[80vh] overflow-y-auto
            rounded-3xl
            border border-slate-200/80
            bg-white p-6
            shadow-[0_16px_50px_rgba(38,78,150,0.14)]
            dark:border-none
            dark:bg-neutral-900
            dark:shadow-[0_16px_50px_rgba(0,0,0,0.3)]
          "
        >
          {/* Close button */}
          <button
            type="button"
            aria-label="Close settings"
            onClick={() => setSettingsWindow(false)}
            className="
              absolute right-5 top-5
              flex h-9 w-9 items-center justify-center
              rounded-full text-slate-500
              transition-colors duration-200
              hover:bg-[#edf5ff] hover:text-[#2450e8]
              dark:text-slate-400
              dark:hover:bg-neutral-800 dark:hover:text-white
            "
          >
            <X size={19} strokeWidth={1.8} />
          </button>

          {/* Header */}
          <div className="mb-8 pr-10">
            <h2
              className="
                font-serif text-3xl font-medium
                tracking-tight text-slate-900
                dark:text-white
              "
            >
              Settings
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              A little space to make Leely feel right for you.
            </p>
          </div>

          {/* Appearance */}
          <section>
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Appearance
              </h3>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Choose how Leely looks on your screen.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {['light', 'dark'].map((option) => {
                const isActive = theme === option;

                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setTheme(option)}
                    className={`
                      rounded-xl border px-4 py-3
                      text-sm font-medium capitalize
                      transition-all duration-200
                      ${
                        isActive
                          ? 'border-[#2450e8] bg-[#2450e8] text-white shadow-[0_4px_12px_rgba(36,80,232,0.2)]'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-[#a8ccff] hover:bg-[#f3f8ff] dark:border-dotted dark:border-slate-500 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-slate-400 dark:hover:bg-slate-700'
                      }
                    `}
                  >
                    {option}
                    {isActive && <span className="ml-2 text-xs">✓</span>}
                  </button>
                );
              })}
            </div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
