import { useEffect, useId, useRef, useState } from 'react';
import { MoreHorizontal } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function MobileNavigation({ items = [], primaryItems = items }) {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const moreButtonRef = useRef(null);
  const moreMenuId = useId();
  const directItems = primaryItems.slice(0, 3);
  const directPaths = new Set(directItems.map((item) => item.to));
  const remainingPaths = new Set(directPaths);
  const remainingItems = [...primaryItems.slice(3), ...items].filter((item) => {
    if (remainingPaths.has(item.to)) return false;
    remainingPaths.add(item.to);
    return true;
  });

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleOutside(event) {
      if (!navRef.current?.contains(event.target)) setIsOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      moreButtonRef.current?.focus();
    }

    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('focusin', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (directItems.length === 0 && remainingItems.length === 0) return null;

  return (
    <nav
      ref={navRef}
      className="fixed inset-x-0 bottom-0 z-40 grid h-16 border-t border-slate-200 bg-white px-2 pb-[env(safe-area-inset-bottom)] lg:hidden"
      style={{ gridTemplateColumns: `repeat(${directItems.length + (remainingItems.length ? 1 : 0)}, minmax(0, 1fr))` }}
      aria-label="Navegação móvel"
    >
      {directItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `flex min-w-0 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
                isActive ? 'text-blue-600' : 'text-slate-500'
              }`
            }
          >
            {Icon && <Icon size={20} />}
            <span className="max-w-full truncate">{item.label}</span>
          </NavLink>
        );
      })}

      {remainingItems.length > 0 && (
        <>
          <button
            ref={moreButtonRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls={moreMenuId}
            onClick={() => setIsOpen((open) => !open)}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
              isOpen ? 'text-blue-600' : 'text-slate-500'
            }`}
          >
            <MoreHorizontal size={20} />
            <span>Mais</span>
          </button>
          <ul
            id={moreMenuId}
            hidden={!isOpen}
            className="absolute bottom-[calc(100%+0.5rem)] left-2 right-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
          >
            {remainingItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`
                    }
                  >
                    {Icon && <Icon size={18} className="shrink-0" />}
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </nav>
  );
}
