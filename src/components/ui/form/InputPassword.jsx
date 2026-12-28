import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function InputPassword({ label, error, className = '', id, name, ...props }) {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || name;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <input
          id={inputId}
          name={name}
          type={showPassword ? 'text' : 'password'}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`w-full pl-3 pr-10 py-2 border rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 ${
            error
              ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
              : 'border-slate-300 focus:ring-blue-100 focus:border-blue-500'
          } ${className}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
          title={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && <span id={`${inputId}-error`} className="text-xs text-red-500 font-medium">{error}</span>}
    </div>
  );
}