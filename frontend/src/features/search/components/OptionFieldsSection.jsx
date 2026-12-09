export default function OptionFieldsSection({ title, children }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
