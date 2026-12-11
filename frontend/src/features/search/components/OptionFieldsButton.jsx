export default function OptionFieldsButton({ label, isActive, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`tex-white font-light ${
        isActive ? 'border-none rounded-full px-8.5 py-5   bg-black/80   text-white' : 'button'
      }`}
    >
      {label}
    </button>
  );
}
