// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import InputPassword from '../src/components/ui/form/InputPassword';
import Modal from '../src/components/ui/container/Modal';
import Notification from '../src/components/ui/message/Notification';
import { useApi } from '../src/hooks/useApi';
import api from '../src/services/api';

vi.mock('../src/services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

it('identifica o controle de visibilidade da senha em português', () => {
  render(<InputPassword label="Senha" name="senha" />);

  fireEvent.click(screen.getByRole('button', { name: 'Mostrar senha' }));
  expect(screen.getByLabelText('Senha').type).toBe('text');
  fireEvent.click(screen.getByRole('button', { name: 'Ocultar senha' }));
  expect(screen.getByLabelText('Senha').type).toBe('password');
});

it('disponibiliza ações de fechamento acessíveis em português', () => {
  const closeModal = vi.fn();
  const closeNotification = vi.fn();
  render(
    <>
      <Modal isOpen title="Exemplo" onClose={closeModal}>Conteúdo</Modal>
      <Notification message="Aviso" onClose={closeNotification} />
    </>
  );

  fireEvent.click(screen.getByRole('button', { name: 'Fechar janela' }));
  fireEvent.click(screen.getByRole('button', { name: 'Fechar notificação' }));
  expect(closeModal).toHaveBeenCalledOnce();
  expect(closeNotification).toHaveBeenCalledOnce();
});

describe('mensagens padrão do cliente de API', () => {
  it.each([
    ['fetchAll', 'get', 'Erro ao obter os dados.'],
    ['getById', 'get', 'Erro ao obter o registro.'],
    ['create', 'post', 'Erro ao criar o registro.'],
    ['update', 'put', 'Erro ao atualizar o registro.'],
    ['deleteData', 'delete', 'Erro ao excluir o registro.'],
  ])('informa falhas de %s em português', async (action, method, message) => {
    api[method].mockRejectedValue(new Error('Network Error'));
    const { result } = renderHook(() => useApi('/items'));

    await act(async () => {
      await result.current[action]('1', {});
    });

    expect(result.current.error).toBe(message);
  });
});
