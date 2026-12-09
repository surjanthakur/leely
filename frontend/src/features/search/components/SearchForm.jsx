export default function SearchForm({
  deleteAllChats,
  handleSubmit,
  onSubmit,
  handleSettings,
  handleInput,
  handleKeyDown,
  register,
  textareaRef,
  maxResults,
  activeDepthHint,
}) {
  return (
    <>
      <div className="shrink-0 bg-transparent px-4 py-6 sm:px-8">
        <div className="mx-auto w-full max-w-3xl">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-3xl border-4 border-black bg-white p-3 shadow-[8px_8px_0px_0px_#000] transition-colors duration-300 dark:border-neutral-600 dark:bg-neutral-800 dark:shadow-white/30"
          >
            {/* optionFields section */}

            <div className="flex items-end gap-2">
              {/* Settings & Delete */}
              <div className="flex shrink-0 gap-1">
                <button
                  type="button"
                  onClick={handleSettings}
                  aria-label="Settings"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-transparent text-neutral-500 transition hover:border-black hover:bg-blue-200 hover:text-black hover:shadow-[2px_2px_0px_0px_#000] dark:text-neutral-300 dark:hover:border-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-white dark:hover:shadow-[2px_2px_0px_0px_#c4f75d]"
                >
                  <Settings2 size={22} />
                </button>
                <button
                  type="button"
                  onClick={deleteAllChats}
                  aria-label="Delete all chats"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-transparent text-red-500 transition hover:border-black hover:bg-red-500 hover:text-black hover:shadow-[2px_2px_0px_0px_#000] dark:hover:border-neutral-400 dark:hover:shadow-[2px_2px_0px_0px_#c4f75d]"
                >
                  <Trash2 size={22} />
                </button>
              </div>

              {/* Textarea */}
              <textarea
                {...register('user_query', {
                  required: 'Please enter a message.',
                  validate: (value) => value.trim().length > 0 || 'Message cannot be empty.',
                })}
                ref={(element) => {
                  textareaRef.current = element;
                  register('user_query').ref(element);
                }}
                rows={1}
                onInput={handleInput}
                onKeyDown={handleKeyDown}
                placeholder="what you want to read today?"
                className="max-h-50 min-h-12 flex-1 resize-none overflow-y-auto bg-transparent px-3 py-3 text-base font-medium text-black outline-none placeholder:text-neutral-400 dark:text-white dark:placeholder:text-neutral-500"
              />

              {/* Send Button */}
              <button
                type="submit"
                aria-label="Send message"
                disabled={isAgentLoading}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-300 text-black shadow-[2px_2px_0px_0px_#000] transition-all hover:bg-blue-400 active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                <SparkleTrioSticker size={25} />
              </button>
            </div>
          </form>

          {/* Helper Text */}
          <div className="mt-4 flex flex-col items-center gap-2">
            <p className="rounded-full border-2 border-black bg-fuchsia-200 px-3 py-1 text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000] dark:border-white/80">
              Press Enter to send · Shift + Enter for a new line
            </p>
            <p className="text-center text-[11px] font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
              {maxResults} results · {activeDepthHint}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
