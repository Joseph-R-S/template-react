export default function Checkbox({ label, description, className = '', ...props }) {
  return (
    <label className={`flex items-start gap-3 cursor-pointer select-none ${className}`}>
      <input
        type="checkbox"
        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-colors"
        {...props}
      />
      <div className="flex flex-col">
        {label && <span className="text-sm font-medium text-slate-800">{label}</span>}
        {description && <span className="text-xs text-slate-500">{description}</span>}
      </div>
    </label>
  );
}