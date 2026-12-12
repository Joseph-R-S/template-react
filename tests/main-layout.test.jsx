// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation, useOutletContext } from 'react-router-dom';
import MainLayout from '../src/layouts/MainLayout';

afterEach(cleanup);

function Page() {
  const { message } = useOutletContext();
  return <h2>{message}</h2>;
}

it('renderiza uma rota e navegação fornecidas pelo projeto', () => {
  render(
    <MemoryRouter initialEntries={['/estoque']}>
      <Routes>
        <Route
          element={
            <MainLayout
              brandName="Meu ERP"
              headerTitle="Estoque"
              navigationItems={[{ to: '/estoque', label: 'Estoque' }]}
              outletContext={{ message: 'Conteúdo do ERP' }}
            />
          }
        >
          <Route path="/estoque" element={<Page />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );

  expect(screen.getByText('Meu ERP')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Estoque' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Conteúdo do ERP' })).toBeTruthy();
  expect(screen.getAllByRole('link', { name: 'Estoque' }).length).toBeGreaterThan(0);
});

it('aceita conteúdo fornecido pelo adaptador no lugar do outlet', () => {
  render(
    <MemoryRouter>
      <MainLayout>
        <p>Permissões indisponíveis</p>
      </MainLayout>
    </MemoryRouter>
  );

  expect(screen.getByText('Permissões indisponíveis')).toBeTruthy();
});

const navigationItems = [
  { to: '/inicio', label: 'Início' },
  { to: '/estoque', label: 'Estoque' },
  { to: '/vendas', label: 'Vendas' },
  { to: '/relatorios', label: 'Relatórios' },
  { to: '/configuracoes', label: 'Configurações' },
];

function CurrentPath() {
  const { pathname } = useLocation();
  return <p>Rota atual: {pathname}</p>;
}

function renderNavigation(mobileNavigationItems) {
  return render(
    <MemoryRouter initialEntries={['/inicio']}>
      <MainLayout
        navigationItems={navigationItems}
        mobileNavigationItems={mobileNavigationItems}
      >
        <CurrentPath />
      </MainLayout>
    </MemoryRouter>
  );
}

it('permite acessar os módulos além dos três atalhos móveis', () => {
  renderNavigation();
  const nav = within(screen.getByRole('navigation', { name: 'Navegação móvel' }));

  expect(nav.getByRole('link', { name: 'Início' })).toBeTruthy();
  expect(nav.getByRole('link', { name: 'Estoque' })).toBeTruthy();
  expect(nav.getByRole('link', { name: 'Vendas' })).toBeTruthy();
  expect(nav.queryByRole('link', { name: 'Relatórios' })).toBeNull();

  const more = nav.getByRole('button', { name: 'Mais' });
  fireEvent.click(more);
  expect(more.getAttribute('aria-expanded')).toBe('true');
  expect(nav.getByRole('link', { name: 'Relatórios' })).toBeTruthy();
  fireEvent.click(nav.getByRole('link', { name: 'Configurações' }));

  expect(screen.getByText('Rota atual: /configuracoes')).toBeTruthy();
  expect(more.getAttribute('aria-expanded')).toBe('false');
  expect(nav.queryByRole('link', { name: 'Configurações' })).toBeNull();
});

it('respeita os atalhos personalizados sem ocultar ou duplicar os demais módulos', () => {
  renderNavigation([navigationItems[4], navigationItems[1]]);
  const nav = within(screen.getByRole('navigation', { name: 'Navegação móvel' }));

  expect(nav.getByRole('link', { name: 'Configurações' })).toBeTruthy();
  expect(nav.getByRole('link', { name: 'Estoque' })).toBeTruthy();
  expect(nav.queryByRole('link', { name: 'Início' })).toBeNull();

  fireEvent.click(nav.getByRole('button', { name: 'Mais' }));
  for (const item of navigationItems) {
    expect(nav.getAllByRole('link', { name: item.label })).toHaveLength(1);
  }
});

it('fecha o menu adicional com Escape e devolve o foco ao botão', () => {
  renderNavigation();
  const nav = within(screen.getByRole('navigation', { name: 'Navegação móvel' }));
  const more = nav.getByRole('button', { name: 'Mais' });
  fireEvent.click(more);
  nav.getByRole('link', { name: 'Relatórios' }).focus();
  fireEvent.keyDown(document, { key: 'Escape' });

  expect(more.getAttribute('aria-expanded')).toBe('false');
  expect(document.activeElement).toBe(more);
});

it('mantém itens móveis adicionais no menu e fecha ao clicar fora', () => {
  const extra = { to: '/extra', label: 'Extra' };
  renderNavigation([...navigationItems.slice(0, 3), extra]);
  const nav = within(screen.getByRole('navigation', { name: 'Navegação móvel' }));
  const more = nav.getByRole('button', { name: 'Mais' });

  fireEvent.click(more);
  expect(nav.getByRole('link', { name: 'Extra' })).toBeTruthy();
  expect(nav.getByRole('link', { name: 'Relatórios' })).toBeTruthy();
  fireEvent.pointerDown(document.body);

  expect(more.getAttribute('aria-expanded')).toBe('false');
  expect(nav.queryByRole('link', { name: 'Extra' })).toBeNull();
});

it('não exibe o botão adicional quando todos os módulos cabem nos atalhos', () => {
  render(
    <MemoryRouter>
      <MainLayout navigationItems={navigationItems.slice(0, 3)} />
    </MemoryRouter>
  );
  const nav = within(screen.getByRole('navigation', { name: 'Navegação móvel' }));

  expect(nav.getAllByRole('link')).toHaveLength(3);
  expect(nav.queryByRole('button', { name: 'Mais' })).toBeNull();
});
