export default function OptionFieldsButton({ label, isActive, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md border-2 px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
        isActive
          ? 'border-purple-500 bg-purple-900/30 text-purple-200'
          : 'border-dashed border-neutral-600 bg-[#2a2a2a] text-neutral-400 hover:border-neutral-400 hover:text-neutral-200'
      }`}
    >
      {label}
    </button>
  );
}
