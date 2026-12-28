const SIZE_CLASSES = {
  sm: 'px-2.5 py-1 text-xs',
  md: 'px-3 py-2 text-sm',
  lg: 'px-3.5 py-2.5 text-base',
};

export default function Select({
  label,
  options = [],
  error,
  size = 'md',
  className = '',
  wrapperClassName = '',
  id,
  name,
  placeholder = 'Selecione uma opção...',
  ...props
}) {
  const selectId = id || name;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <div className={`flex flex-col gap-1.5 w-full ${wrapperClassName}`}>
      {label && (
        <label htmlFor={selectId} className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
          {label}
        </label>
      )}
      <select
        id={selectId}
        name={name}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${selectId}-error` : undefined}
        className={`w-full border rounded-lg bg-white transition-colors focus:outline-none focus:ring-2 ${sizeClass} ${
          error
            ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
            : 'border-slate-300 focus:ring-blue-100 focus:border-blue-500'
        } ${className}`}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span id={`${selectId}-error`} className="text-xs text-red-500 font-medium">{error}</span>}
    </div>
  );
}