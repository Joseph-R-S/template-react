import { useEffect, useState } from 'react';

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function ImageInput({
  label,
  name,
  value = '',
  onFileSelect,
  disabled = false,
  uploading = false,
}) {
  const [localPreview, setLocalPreview] = useState(null);
  const [error, setError] = useState('');
  const preview = localPreview?.value === value ? localPreview.url : value;

  useEffect(() => () => {
    if (localPreview?.url) URL.revokeObjectURL(localPreview.url);
  }, [localPreview]);

  const handleChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setError('Selecione uma imagem JPG, PNG ou WEBP.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError('A imagem deve ter no máximo 5 MB.');
      return;
    }

    setError('');
    setLocalPreview({ url: URL.createObjectURL(file), value });
    if (await onFileSelect(file) === false) {
      setError('Não foi possível enviar a imagem. Tente novamente.');
    }
  };

  return (
    <div className="flex w-full flex-col gap-1.5">
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-wider text-slate-700">
        {label}
      </label>
      <div className="flex flex-col gap-4 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center">
        {preview ? (
          <img
            src={preview}
            alt="Pré-visualização do logotipo"
            className="h-24 w-24 rounded-lg border border-slate-200 bg-white object-contain p-1"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-300 text-xs text-slate-400"
          >
            Sem imagem
          </div>
        )}
        <div className="min-w-0 flex-1">
          <input
            id={name}
            name={name}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChange}
            disabled={disabled}
            aria-describedby={error ? `${name}-error` : undefined}
            className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-semibold file:text-blue-700 hover:file:bg-blue-100 disabled:opacity-50"
          />
          <p className="mt-1 text-xs text-slate-500">
            {uploading ? 'Enviando imagem...' : 'JPG, PNG ou WEBP, até 5 MB.'}
          </p>
          {error && (
            <p id={`${name}-error`} className="mt-1 text-xs font-medium text-red-600" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
