export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  compact = false,
  className = '',
  ...props
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white text-center ${
        compact ? 'min-h-40 p-5' : 'min-h-60 p-8'
      } ${className}`}
      {...props}
    >
      {Icon && (
        <span
          className={`flex items-center justify-center rounded-2xl bg-slate-100 text-slate-500 ${
            compact ? 'h-11 w-11' : 'h-14 w-14'
          }`}
        >
          <Icon size={compact ? 20 : 26} />
        </span>
      )}

      {title && (
        <h3
          className={`font-bold text-slate-800 ${
            compact ? 'mt-3 text-base' : 'mt-4 text-lg'
          }`}
        >
          {title}
        </h3>
      )}

      {description && (
        <p className="mt-1 max-w-md text-sm text-slate-500">
          {description}
        </p>
      )}

      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}