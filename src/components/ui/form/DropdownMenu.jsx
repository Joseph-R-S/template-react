import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown } from 'lucide-react';

export default function DropdownMenu({ 
  label = 'Ações', 
  items = [], 
  variant = 'outline',
  ariaLabel = label,
  buttonClassName = '',
  header,
  menuWidth = 192,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const hasHeader = Boolean(header);

  useEffect(() => {
    if (!isOpen) return undefined;

    const updateMenuPosition = () => {
      const button = buttonRef.current;
      if (!button) return;

      const rect = button.getBoundingClientRect();
      const actualMenuWidth = Math.min(menuWidth, window.innerWidth - 16);
      const menuHeight = Math.min(
        items.length * 40 + (hasHeader ? 72 : 8),
        window.innerHeight - 16
      );
      const maxLeft = window.innerWidth - actualMenuWidth - 8;
      const openAbove =
        window.innerHeight - rect.bottom < menuHeight + 8 &&
        rect.top > menuHeight + 8;

      setMenuPosition({
        left: Math.max(8, Math.min(rect.right - actualMenuWidth, maxLeft)),
        top: openAbove
          ? undefined
          : Math.min(rect.bottom + 8, window.innerHeight - menuHeight - 8),
        bottom: openAbove ? window.innerHeight - rect.top + 8 : undefined,
      });
    };

    function handleClickOutside(event) {
      if (buttonRef.current?.contains(event.target)) return;
      if (menuRef.current?.contains(event.target)) return;
      setIsOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      buttonRef.current?.focus();
    }

    updateMenuPosition();
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', updateMenuPosition);
    window.addEventListener('scroll', updateMenuPosition, true);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', updateMenuPosition);
      window.removeEventListener('scroll', updateMenuPosition, true);
    };
  }, [isOpen, items.length, hasHeader, menuWidth]);

  const buttonStyles = variant === 'primary' 
    ? 'bg-blue-600 text-white hover:bg-blue-700' 
    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50';

  return (
    <div className="inline-block text-left">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className={`inline-flex items-center justify-between gap-2 px-4 py-2 text-sm font-medium rounded-lg shadow-sm transition-colors ${buttonStyles} ${buttonClassName}`}
      >
        <span>{label}</span>
        <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && menuPosition && createPortal(
        <div
          ref={menuRef}
          role="menu"
          aria-label={ariaLabel}
          style={{
            position: 'fixed',
            left: menuPosition.left,
            top: menuPosition.top,
            bottom: menuPosition.bottom,
            width: Math.min(menuWidth, window.innerWidth - 16),
            maxHeight: 'calc(100vh - 16px)',
          }}
          className="z-[100] overflow-y-auto rounded-lg bg-white shadow-lg ring-1 ring-black/5 divide-y divide-slate-100 animate-in fade-in zoom-in-95 duration-100"
        >
          {header && (
            <div className="border-b border-slate-100 px-4 py-3">
              {header}
            </div>
          )}
          <div className="py-1">
            {items.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key || `${item.label}-${index}`}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={(event) => {
                    event.stopPropagation();
                    if (item.onClick) item.onClick();
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2 text-left text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    item.danger 
                      ? 'text-red-600 hover:bg-red-50' 
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {Icon && <Icon size={16} className="shrink-0" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}