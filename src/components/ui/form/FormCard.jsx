import Button from './Button';

export default function FormCard({
  title = '',
  subtitle = '',
  children,
  onSubmit,
  onCancel,
  onReset,
  cancelLabel = 'Cancelar',
  resetLabel = 'Limpar',
  submitLabel = 'Salvar',
  loadingLabel = 'Processando...',
  loading = false,
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {(title || subtitle) && (
        <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-3">
          {title && <h3 className="text-base font-bold text-slate-800">{title}</h3>}
          {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
        </div>
      )}

      <form onSubmit={onSubmit}>
        <div className="flex flex-col gap-3 p-6">
          {children}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 px-6 py-4">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
              {cancelLabel}
            </Button>
          )}
          {onReset && (
            <Button type="button" variant="outline" onClick={onReset} disabled={loading}>
              {resetLabel}
            </Button>
          )}

          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? loadingLabel : submitLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}
