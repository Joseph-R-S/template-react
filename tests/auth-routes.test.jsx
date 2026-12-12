// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from '../src/App';
import { isDemoSession, storeDemoAuth } from '../src/utils/auth';

vi.mock('../src/config/branding', () => ({
  branding: { name: 'Marca ERP', logo: '/marca.png', favicon: '/icone.png' },
}));

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/');
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function openApp(path = '/') {
  window.history.replaceState({}, '', path);
  return render(<App />);
}

function submitLogin(username, password) {
  fireEvent.change(screen.getByLabelText(/Usuário/), { target: { value: username } });
  fireEvent.change(screen.getByLabelText('Senha'), { target: { value: password } });
  fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));
}

describe('autenticação e rotas', () => {
  it('redireciona uma rota protegida para o login quando não há sessão', async () => {
    openApp('/dashboard');

    expect(await screen.findByRole('button', { name: 'Entrar' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Entrar em Marca ERP' })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Logo Marca ERP' }).getAttribute('src'))
      .toBe('/marca.png');
    expect(window.location.pathname).toBe('/login');
  });

  it.each([
    ['outro', 'admin'],
    ['admin', 'incorreta'],
  ])('rejeita credenciais inválidas (%s)', async (username, password) => {
    openApp('/login');
    submitLogin(username, password);

    expect((await screen.findByRole('alert')).textContent).toContain('Usuário ou senha inválidos.');
    expect(window.location.pathname).toBe('/login');
    expect(isDemoSession()).toBe(false);
  });

  it('entra com admin, mantém a sessão ao remontar e permite navegar sem API', async () => {
    const app = openApp('/login');
    submitLogin('admin', 'admin');

    await waitFor(() => expect(window.location.pathname).toBe('/dashboard'));
    expect(await screen.findByRole('heading', { name: 'Painel', level: 2 })).toBeTruthy();
    expect(screen.getByText('Marca ERP')).toBeTruthy();
    expect(isDemoSession()).toBe(true);

    app.unmount();
    openApp('/dashboard');

    expect(await screen.findByRole('heading', { name: 'Painel', level: 2 })).toBeTruthy();
    expect(window.location.pathname).toBe('/dashboard');
  });

  it.each(['/inexistente', '/modulo/inexistente', '/dashboard/inexistente'])(
    'mostra 404 para a rota não cadastrada %s',
    async (path) => {
      storeDemoAuth();
      openApp(path);

      expect(await screen.findByRole('heading', { name: 'Página não encontrada' })).toBeTruthy();
      expect(window.location.pathname).toBe(path);
      expect(screen.queryByText('Página de demonstração')).toBeNull();

      fireEvent.click(screen.getByRole('link', { name: 'Ir para o início' }));
      await waitFor(() => expect(window.location.pathname).toBe('/dashboard'));
      expect(await screen.findByRole('heading', { name: 'Painel', level: 2 })).toBeTruthy();
    }
  );

  it('mostra 404 para uma rota desconhecida sem sessão e permite voltar ao login', async () => {
    openApp('/inexistente');

    expect(await screen.findByRole('heading', { name: 'Página não encontrada' })).toBeTruthy();
    expect(window.location.pathname).toBe('/inexistente');
    fireEvent.click(screen.getByRole('link', { name: 'Ir para o início' }));
    expect(await screen.findByRole('button', { name: 'Entrar' })).toBeTruthy();
    expect(window.location.pathname).toBe('/login');
  });

  it('encerra a sessão e impede novo acesso à rota protegida', async () => {
    storeDemoAuth();
    localStorage.setItem('token', 'token-de-outro-projeto');
    const app = openApp('/dashboard');

    fireEvent.click(await screen.findByRole('button', { name: 'Abrir opções do perfil' }));
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Sair' }));

    expect(await screen.findByRole('button', { name: 'Entrar' })).toBeTruthy();
    expect(isDemoSession()).toBe(false);
    expect(localStorage.getItem('token')).toBe('token-de-outro-projeto');
    app.unmount();

    openApp('/dashboard');
    expect(await screen.findByRole('button', { name: 'Entrar' })).toBeTruthy();
    expect(window.location.pathname).toBe('/login');
  });

  it('não autentica uma sessão que não seja a demonstração', async () => {
    localStorage.setItem('token', 'token-de-outro-projeto');
    openApp('/dashboard');

    expect(await screen.findByRole('button', { name: 'Entrar' })).toBeTruthy();
    expect(window.location.pathname).toBe('/login');
    expect(localStorage.getItem('token')).toBe('token-de-outro-projeto');
  });
});
