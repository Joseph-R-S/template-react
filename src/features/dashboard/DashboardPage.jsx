import { branding } from '../../config/branding';

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Painel</h2>
      <p className="mt-2 text-sm text-slate-600">
        Bem-vindo ao {branding.name}.
      </p>
    </section>
  );
}
