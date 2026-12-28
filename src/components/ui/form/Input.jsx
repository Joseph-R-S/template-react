export default function Input({
  label,
  error,
  required,
  className = '',
  id,
  name,
  type,
  onWheel,
  'aria-describedby': ariaDescribedBy,
  ...props
}) {
  const inputId = id || name;

  const numberStyles = type === 'number'
    ? '[&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none appearance-textfield'
    : '';
  const handleWheel = (event) => {
    onWheel?.(event);
    if (type === 'number' && !event.defaultPrevented) {
      event.currentTarget.blur();
    }
  };

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${inputId}-error` : ariaDescribedBy}
        className={`w-full px-3 py-2 border rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
            : 'border-slate-300 focus:ring-blue-100 focus:border-blue-500'
        } ${numberStyles} ${className}`}
        {...props}
        onWheel={handleWheel}
      />
      {error && <span id={`${inputId}-error`} className="text-xs text-red-500 font-medium">{error}</span>}
    </div>
  );
}