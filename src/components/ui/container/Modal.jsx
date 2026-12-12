import { useEffect, useId, useState } from 'react';
import { X } from 'lucide-react';

let activeModalCount = 0;
let originalBodyOverflow = '';

export default function Modal({
  isOpen,
  onClose,
  titleBgColor = 'bg-slate-50/50',
  titleTextColor = 'text-slate-800',
  closeButtonClassName = 'text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg p-1.5 transition-colors',
  title = '',
  children,
  footer,
  footerClassName = 'border-t border-slate-100 bg-slate-50/50 px-6 py-4',
  maxWidth = 'max-w-lg',
}) {
  const [isVisible, setIsVisible] = useState(isOpen);
  const [isAnimating, setIsAnimating] = useState(false);
  const titleId = useId();

  if (isOpen && !isVisible) {
    setIsVisible(true);
  }

  useEffect(() => {
    if (isOpen) {
      if (activeModalCount === 0) {
        originalBodyOverflow = document.body.style.overflow;
      }
      activeModalCount += 1;
      document.body.style.overflow = 'hidden';
      const frameId = requestAnimationFrame(() => setIsAnimating(true));

      return () => {
        cancelAnimationFrame(frameId);
        activeModalCount = Math.max(0, activeModalCount - 1);
        if (activeModalCount === 0) {
          document.body.style.overflow = originalBodyOverflow;
        }
      };
    }

    const frameId = requestAnimationFrame(() => setIsAnimating(false));
    const timer = setTimeout(() => setIsVisible(false), 200);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-2 transition-all duration-200 ease-out sm:p-3 lg:p-4 ${
        isAnimating ? 'bg-slate-900/50 opacity-100' : 'bg-slate-900/0 opacity-0'
      }`}
    >
      <div className="fixed inset-0" onClick={() => onClose?.()} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={`relative z-10 flex max-h-[calc(100dvh-1rem)] w-full ${maxWidth} flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl transition-all duration-200 ease-out sm:max-h-[calc(100dvh-1.5rem)] lg:max-h-[90vh] ${
          isAnimating ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
        }`}
      >
        {title && (
          <div className={`flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-6 sm:py-4 ${titleBgColor}`}>
            <h3 id={titleId} className={`text-base font-bold ${titleTextColor}`}>
              {title}
            </h3>
            <button
              type="button"
              onClick={() => onClose?.()}
              className={closeButtonClassName}
              aria-label="Fechar janela"
            >
              <X size={18} />
            </button>
          </div>
        )}

        <div className="min-h-0 overflow-y-auto p-3 sm:p-4 lg:p-6">
          {children}
        </div>

        {footer && (
          <div className={`shrink-0 ${footerClassName}`}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
