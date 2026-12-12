// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllEnvs();
  document.head.innerHTML = '';
  document.title = '';
});

describe('configuração da API', () => {
  it('informa que VITE_API_URL é necessária antes de enviar uma requisição', async () => {
    vi.stubEnv('VITE_API_URL', '');
    const { default: api } = await import('../src/services/api');
    const adapter = vi.fn();

    await expect(api.get('/items', { adapter })).rejects.toMatchObject({
      code: 'API_CONFIG_ERROR',
      message: expect.stringContaining('VITE_API_URL'),
    });
    expect(adapter).not.toHaveBeenCalled();
  });

  it.each(['localhost:3000', '//api.example.com', 'ftp://api.example.com', 'https://api.example.com?key=1'])(
    'rejeita a URL inválida %s antes de enviar a requisição',
    async (url) => {
      vi.stubEnv('VITE_API_URL', url);
      const { default: api } = await import('../src/services/api');
      const adapter = vi.fn();

      await expect(api.get('/items', { adapter })).rejects.toMatchObject({
        code: 'API_CONFIG_ERROR',
      });
      expect(adapter).not.toHaveBeenCalled();
    }
  );

  it.each(['https://api.example.com/v1', '/api'])(
    'usa a base configurada %s sem enviar credenciais automaticamente',
    async (url) => {
      vi.stubEnv('VITE_API_URL', url);
      localStorage.setItem('token', 'token-de-teste');
      const { default: api } = await import('../src/services/api');
      const adapter = vi.fn(async (config) => ({
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      }));

      await api.get('/items', { adapter });

      expect(adapter).toHaveBeenCalledOnce();
      expect(adapter.mock.calls[0][0].baseURL).toBe(url);
      expect(adapter.mock.calls[0][0].headers.get('Authorization')).toBeUndefined();
    }
  );

  it('permite que o projeto configure suas próprias credenciais', async () => {
    vi.stubEnv('VITE_API_URL', '/api');
    const { default: api } = await import('../src/services/api');
    const adapter = vi.fn(async (config) => ({
      data: {},
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    }));

    await api.get('/items', {
      adapter,
      headers: { Authorization: 'Bearer projeto' },
    });

    expect(adapter.mock.calls[0][0].headers.get('Authorization')).toBe('Bearer projeto');
  });

  it('propaga erros 401 sem alterar a sessão nem redirecionar', async () => {
    vi.stubEnv('VITE_API_URL', '/api');
    localStorage.setItem('template.demoSession', 'active');
    window.history.replaceState({}, '', '/dashboard');
    const { default: api } = await import('../src/services/api');
    const error = { response: { status: 401 } };

    await expect(api.get('/items', { adapter: () => Promise.reject(error) })).rejects.toBe(error);
    expect(localStorage.getItem('template.demoSession')).toBe('active');
    expect(window.location.pathname).toBe('/dashboard');
  });
});

describe('identidade da aplicação', () => {
  it('aplica nome e favicon configurados ao documento', async () => {
    vi.stubEnv('VITE_APP_NAME', 'Meu ERP');
    vi.stubEnv('VITE_APP_LOGO', '/marca.png');
    vi.stubEnv('VITE_APP_FAVICON', '/icone.png');
    const { branding, applyBranding } = await import('../src/config/branding');

    applyBranding();

    expect(branding.name).toBe('Meu ERP');
    expect(branding.logo).toBe('/marca.png');
    expect(document.title).toBe('Meu ERP');
    expect(document.querySelector('link[rel="icon"]').getAttribute('href')).toBe('/icone.png');
  });

  it('usa uma identidade neutra quando as variáveis não são definidas', async () => {
    vi.stubEnv('VITE_APP_NAME', '');
    vi.stubEnv('VITE_APP_LOGO', '');
    vi.stubEnv('VITE_APP_FAVICON', '');
    const { branding, applyBranding } = await import('../src/config/branding');

    applyBranding();

    expect(branding.name).toBe('Template');
    expect(branding.logo).toBe('');
    expect(document.title).toBe('Template');
    expect(document.querySelector('link[rel="icon"]').getAttribute('href'))
      .toBe(`${import.meta.env.BASE_URL}favicon.svg`);
  });
});
