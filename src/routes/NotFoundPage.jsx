import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-semibold text-blue-600">404</p>
        <h1 className="mt-2 text-xl font-bold text-slate-900">Página não encontrada</h1>
        <p className="mt-2 text-sm text-slate-600">
          O endereço informado não corresponde a uma página disponível.
        </p>
        <Link to="/" className="mt-5 inline-block font-semibold text-blue-700 hover:text-blue-800">
          Ir para o início
        </Link>
      </section>
    </main>
  );
}
