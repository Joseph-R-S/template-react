import { useState, useEffect } from "react";
import { Check, TriangleAlert, X, Info } from "lucide-react";

const TYPE_CONFIGS = {
  SUCCESS: {
    bg: 'bg-green-50 border-green-400 text-green-800',
    icon: Check
  },
  ALERT: {
    bg: 'bg-yellow-50 border-yellow-400 text-yellow-800',
    icon: TriangleAlert
  },
  DANGER: {
    bg: 'bg-red-50 border-red-400 text-red-800',
    icon: X
  },
  INFO: {
    bg: 'bg-blue-50 border-blue-400 text-blue-800',
    icon: Info
  }
};

export default function Notification({
  type = 'INFO',
  variant = 'inline',
  message,
  duration = 4000,
  onClose
}) {
  const [visible, setVisible] = useState(true);
  const config = TYPE_CONFIGS[type] || TYPE_CONFIGS.INFO;
  
  const IconComponent = config.icon;

  useEffect(() => {
    if (variant === 'toast' && duration > 0) {
      const timer = setTimeout(() => {
        setVisible(false);
        if (onClose) onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [variant, duration, onClose]);

  if (!visible) return null;

  const handleClose = () => {
    setVisible(false);
    if (onClose) onClose();
  };

  const baseStyles = `flex items-center p-4 text-sm rounded-lg border ${config.bg} transition-all duration-300`;

  const variantStyles = variant === 'toast'
    ? 'fixed top-5 right-5 z-[60] shadow-lg max-w-sm animate-bounce-short'
    : 'w-full mb-4';

  return (
    <div className={`${baseStyles} ${variantStyles}`} role="alert">
      <span className="inline-flex items-center justify-center flex-shrink-0 mr-3">
        <IconComponent size={20} className="shrink-0" />
      </span>

      <div className="flex-1 font-medium">{message}</div>

      <button
        type="button"
        onClick={handleClose}
        className="ml-auto -mx-1.5 -my-1.5 rounded-lg p-1.5 inline-flex h-8 w-8 hover:bg-black/5 items-center justify-center transition-colors"
        aria-label="Fechar notificação"
      >
        <X size={16} />
      </button>
    </div>
  );
}