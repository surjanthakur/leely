import { AnimatePresence, motion } from 'motion/react';
import { X, Trash2, AlertTriangle } from 'reicon-react';

export default function DeletechatsWindow({
  deleteChatsWindow,
  setDeleteChatsWindow,
  deleteAllchats,
}) {
  return (
    <AnimatePresence>
      {deleteChatsWindow && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={setDeleteChatsWindow(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Dialog */}
          <motion.div
            key="dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-chats-title"
            aria-describedby="delete-chats-desc"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: 8,
              scale: 0.97,
              transition: { duration: 0.13, ease: [0.4, 0, 1, 1] },
            }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'center' }}
            className="
              fixed left-1/2 top-1/2 z-50
              w-[min(26rem,calc(100vw-2rem))]
              -translate-x-1/2 -translate-y-1/2
              rounded-3xl border border-slate-200/80
              bg-white p-6
              shadow-[0_16px_50px_rgba(38,78,150,0.14)]
              dark:border-none dark:bg-neutral-900
              dark:shadow-[0_16px_50px_rgba(0,0,0,0.3)]
            "
          >
            {/* Close button */}
            <button
              type="button"
              aria-label="Close"
              onClick={setDeleteChatsWindow(false)}
              disabled={deleteChatsWindow}
              className="
                absolute right-5 top-5
                flex h-9 w-9 items-center justify-center
                rounded-full text-slate-500
                transition-colors duration-200
                hover:bg-[#edf5ff] hover:text-[#2450e8]
                dark:text-slate-400
                dark:hover:bg-neutral-800 dark:hover:text-white
                disabled:cursor-not-allowed disabled:opacity-50
              "
            >
              <X size={19} strokeWidth={1.8} />
            </button>

            {/* Icon */}
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
              <AlertTriangle size={26} />
            </div>

            {/* Header (centered) */}
            <div className="text-center">
              <h2
                id="delete-chats-title"
                className="font-serif text-2xl font-medium tracking-tight text-slate-900 dark:text-white"
              >
                Delete all chats?
              </h2>

              <p
                id="delete-chats-desc"
                className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400"
              >
                This will permanently remove every conversation. This action cannot be undone.
              </p>
            </div>

            {/* Centered actions */}
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={setDeleteChatsWindow(false)}
                disabled={deleteChatsWindow}
                className="
                  w-full rounded-xl border border-slate-200 bg-white
                  px-5 py-3 text-sm font-medium text-slate-600
                  transition-all duration-200
                  hover:border-slate-300 hover:bg-slate-50
                  dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300
                  dark:hover:bg-slate-700
                  disabled:cursor-not-allowed disabled:opacity-60
                  sm:w-auto
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={deleteAllchats}
                disabled={deleteChatsWindow}
                className="
                  flex w-full items-center justify-center gap-2
                  rounded-xl bg-red-500 px-5 py-3
                  text-sm font-medium text-white
                  shadow-[0_4px_12px_rgba(239,68,68,0.25)]
                  transition-all duration-200
                  hover:bg-red-600 active:bg-red-700
                  disabled:cursor-not-allowed disabled:opacity-60
                  sm:w-auto
                "
              >
                {deleteChatsWindow ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Deleting…
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Delete all chats
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
