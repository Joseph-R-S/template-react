const TONE_CLASSES = {
  neutral: {
    icon: 'bg-slate-100 text-slate-600',
    value: 'text-slate-900',
  },
  info: {
    icon: 'bg-blue-50 text-blue-700',
    value: 'text-blue-700',
  },
  success: {
    icon: 'bg-emerald-50 text-emerald-700',
    value: 'text-emerald-700',
  },
  warning: {
    icon: 'bg-amber-50 text-amber-700',
    value: 'text-amber-700',
  },
  danger: {
    icon: 'bg-red-50 text-red-700',
    value: 'text-red-700',
  },
  accent: {
    icon: 'bg-violet-50 text-violet-700',
    value: 'text-violet-700',
  },
};

export default function StatCard({
  icon: Icon,
  label,
  value,
  sublabel,
  tone = 'neutral',
  className = '',
  ...props
}) {
  const toneClass = TONE_CLASSES[tone] || TONE_CLASSES.neutral;

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm ${className}`}
      {...props}
    >
      {Icon && (
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${toneClass.icon}`}
        >
          <Icon size={20} />
        </span>
      )}
      <div className="min-w-0">
        {label && (
          <p className="truncate text-xs font-medium text-slate-500">
            {label}
          </p>
        )}
        <p className={`mt-0.5 truncate text-lg font-bold ${toneClass.value}`}>
          {value}
        </p>
        {sublabel && (
          <p className="mt-0.5 truncate text-xs text-slate-400">
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
}