import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import Button from '../../components/ui/form/Button';
import Input from '../../components/ui/form/Input';
import InputPassword from '../../components/ui/form/InputPassword';
import Notification from '../../components/ui/message/Notification';
import { branding } from '../../config/branding';
import { storeDemoAuth } from '../../utils/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(null);

    if (user.trim() !== 'admin' || password !== 'admin') {
      setError('Usuário ou senha inválidos.');
      return;
    }

    storeDemoAuth();

    navigate('/', { replace: true });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      {error && (
        <Notification
          type="DANGER"
          variant="toast"
          message={error}
          onClose={() => setError(null)}
        />
      )}
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold text-white">
            {branding.logo ? (
              <img
                src={branding.logo}
                alt={`Logo ${branding.name}`}
                className="h-14 w-14 rounded-2xl object-cover"
              />
            ) : branding.name.charAt(0).toUpperCase()}
          </span>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Entrar em {branding.name}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Acesse sua conta para continuar.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Modo local: use <strong>admin</strong> como usuário e senha.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Usuário"
            name="user"
            type="text"
            value={user}
            onChange={(event) => setUser(event.target.value)}
            autoComplete="username"
            required
          />
          <InputPassword
            label="Senha"
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
          <Button type="submit" className="w-full">
            <LogIn size={17} />
            Entrar
          </Button>
        </form>
      </section>
    </main>
  );
}