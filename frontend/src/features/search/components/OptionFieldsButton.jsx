export default function OptionFieldsButton({ active, onClick, label, description }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      title={description}
      className={[
        'shrink-0 rounded-lg border-2 px-2.5 py-1.5 text-[11px] font-black uppercase leading-none tracking-wide transition-all duration-150',
        'focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-[#c4f75d]',
        active
          ? '-translate-y-0.5  bg-blue-300 text-black shadow-[2px_2px_0px_0px_#000]'
          : 'border-transparent text-neutral-500 hover:-translate-y-0.5 hover:bg-[#f4f4f0] hover:text-black hover:shadow-[2px_2px_0px_0px_#000] dark:text-neutral-400 dark:hover:border-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-white dark:hover:shadow-[2px_2px_0px_0px_#c4f75d]',
      ].join(' ')}
    >
      {label}
    </button>
  );
}
