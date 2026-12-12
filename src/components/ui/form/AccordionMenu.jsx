import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function AccordionMenu({ 
  title, 
  icon: Icon, 
  children, 
  defaultOpen = false 
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="w-full border-b border-slate-200">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-3 px-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
      >
        <div className="flex items-center gap-3">
          {Icon && <Icon size={18} className="text-slate-500 shrink-0" />}
          <span>{title}</span>
        </div>
        <ChevronDown
          size={16}
          className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="pl-9 pr-2 pb-3 pt-1 space-y-1 text-sm text-slate-600 transition-all duration-300">
          {children}
        </div>
      )}
    </div>
  );
}