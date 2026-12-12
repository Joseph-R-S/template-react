const VARIANT_CLASSES = {
  underline: {
    list: 'flex border-b border-slate-200 gap-1 overflow-x-auto',
    tab: 'inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap',
    active: 'border-blue-600 text-blue-700',
    inactive: 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300',
  },
  pills: {
    list: 'inline-flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1',
    tab: 'inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap',
    active: 'bg-white text-slate-900 shadow-sm',
    inactive: 'text-slate-600 hover:text-slate-900 hover:bg-white/60',
  },
};

export default function Tabs({
  tabs = [],
  value,
  onChange,
  variant = 'underline',
  className = '',
  ...props
}) {
  const styles = VARIANT_CLASSES[variant] || VARIANT_CLASSES.underline;

  return (
    <div
      role="tablist"
      className={`${styles.list} ${className}`}
      {...props}
    >
      {tabs.map((tab) => {
        const isActive = tab.value === value;
        const Icon = tab.icon;

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={tab.disabled}
            onClick={() => onChange?.(tab.value)}
            className={`${styles.tab} ${
              isActive ? styles.active : styles.inactive
            } ${tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {Icon && <Icon size={15} className="shrink-0" />}
            <span>{tab.label}</span>
            {tab.badge !== undefined && tab.badge !== null && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'bg-slate-200/80 text-slate-600'
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}