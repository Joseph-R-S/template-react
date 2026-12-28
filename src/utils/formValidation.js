const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeCnpj(value) {
  return String(value ?? '').trim().replace(/[./-]/g, '').replace(/[a-z]/g, (character) => (
    character.toUpperCase()
  ));
}

export function formatCnpj(value = '') {
  const normalized = normalizeCnpj(value);
  if (!/^[A-Z0-9]*$/.test(normalized)) return normalized.slice(0, 18);

  const characters = normalized.slice(0, 14);
  return [
    characters.slice(0, 2),
    characters.length > 2 ? `.${characters.slice(2, 5)}` : '',
    characters.length > 5 ? `.${characters.slice(5, 8)}` : '',
    characters.length > 8 ? `/${characters.slice(8, 12)}` : '',
    characters.length > 12 ? `-${characters.slice(12)}` : '',
  ].join('');
}

export function isValidCnpj(value) {
  const cnpj = normalizeCnpj(value);
  if (!/^[A-Z0-9]{12}[0-9]{2}$/.test(cnpj) || /^(\d)\1{13}$/.test(cnpj)) return false;

  const calculateDigit = (source, weights) => {
    const sum = [...source].reduce(
      (total, character, index) => total + (character.charCodeAt(0) - 48) * weights[index],
      0
    );
    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };

  const firstDigit = calculateDigit(cnpj.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const secondDigit = calculateDigit(
    cnpj.slice(0, 13),
    [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  );

  return Number(cnpj[12]) === firstDigit && Number(cnpj[13]) === secondDigit;
}

export function validateField(value, field) {
  const normalized = value == null ? '' : String(value).trim();
  if (field.required && !normalized) return `${field.label} é obrigatório.`;
  if (!normalized) return '';

  if (field.minLength && normalized.length < field.minLength) {
    return `${field.label} deve ter pelo menos ${field.minLength} caracteres.`;
  }
  if (field.maxLength && normalized.length > field.maxLength) {
    return `${field.label} deve ter no máximo ${field.maxLength} caracteres.`;
  }
  if (field.type === 'email' && !EMAIL_PATTERN.test(normalized)) {
    return 'Informe um e-mail válido.';
  }
  if (field.type === 'url') {
    try {
      const url = new URL(normalized);
      if (!['http:', 'https:'].includes(url.protocol)) {
        return 'Informe uma URL válida.';
      }
    } catch {
      return 'Informe uma URL válida.';
    }
  }
  if (field.validate) return field.validate(value) || '';

  return '';
}

export function validateForm(values, fields) {
  return fields.reduce((errors, field) => {
    const error = validateField(values[field.name], field);
    if (error) errors[field.name] = error;
    return errors;
  }, {});
}

export function getServerFieldErrors(error, fields) {
  const serverErrors = error.response?.data?.errors;
  if (!Array.isArray(serverErrors)) return {};

  return serverErrors.reduce((fieldErrors, message) => {
    const match = String(message).match(/['"]([a-zA-Z0-9_]+)['"]/);
    const field = fields.find((candidate) => candidate.name === match?.[1]);
    if (field) fieldErrors[field.name] = 'Verifique o valor informado.';
    return fieldErrors;
  }, {});
}
