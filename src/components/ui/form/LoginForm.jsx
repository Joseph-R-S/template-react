import { useState } from 'react';
import { Lock, LogIn, Mail } from 'lucide-react';
import Button from './Button';
import Input from './Input';
import InputPassword from './InputPassword';
import Notification from '../message/Notification';

export default function LoginForm({
  title = 'Acessar sistema',
  subtitle = 'Entre com suas credenciais para continuar.',
  brandBadge,
  onSubmit,
  loading = false,
  error = null,
  onClearError,
  initialIdentifier = '',
  identifierLabel = 'E-mail ou usuário',
  identifierName = 'login',
  identifierType = 'text',
  identifierPlaceholder = 'seu@email.com ou usuário',
  submitLabel = 'Entrar',
  footer,
  className = '',
}) {
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [senha, setSenha] = useState('');
  const [validationError, setValidationError] = useState('');

  const activeError = validationError || error;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const cleanIdentifier = identifier.trim();

    if (!cleanIdentifier || !senha) {
      setValidationError('Preencha o usuário/e-mail e a senha.');
      return;
    }

    setValidationError('');
    onClearError?.();
    await onSubmit?.({
      [identifierName]: cleanIdentifier,
      login: cleanIdentifier,
      email: cleanIdentifier,
      senha,
    });
  };

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 ${className}`}
    >
      <div className="mb-6">
        {brandBadge && <div className="mb-3">{brandBadge}</div>}
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">
            {subtitle}
          </p>
        )}
      </div>

      {activeError && (
        <div className="mb-4">
          <Notification
            type="DANGER"
            message={activeError}
            onClose={() => {
              setValidationError('');
              onClearError?.();
            }}
          />
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label={identifierLabel}
          name={identifierName}
          type={identifierType}
          value={identifier}
          onChange={(event) => {
            setIdentifier(event.target.value);
            if (validationError) setValidationError('');
          }}
          placeholder={identifierPlaceholder}
          autoComplete="username"
          required
          autoFocus
          icon={Mail}
        />

        <InputPassword
          label="Senha"
          name="senha"
          value={senha}
          onChange={(event) => {
            setSenha(event.target.value);
            if (validationError) setValidationError('');
          }}
          placeholder="Digite sua senha"
          autoComplete="current-password"
          required
          icon={Lock}
        />

        <Button
          type="submit"
          className="w-full justify-center"
          disabled={loading}
        >
          <LogIn size={17} />
          {loading ? 'Entrando...' : submitLabel}
        </Button>
      </form>

      {footer && (
        <div className="mt-6 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
          {footer}
        </div>
      )}
    </div>
  );
}