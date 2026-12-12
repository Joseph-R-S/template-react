// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { identity } from './config'

function renderApp(path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
}

beforeEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
})

afterEach(cleanup)

describe('template', () => {
  it('uses the configured identity and navigates between routes', () => {
    renderApp()
    expect(screen.getByRole('heading', { name: `Bem-vindo ao ${identity.name}` })).toBeTruthy()
    expect(document.title).toBe(identity.name)
    fireEvent.click(screen.getByRole('link', { name: 'Sobre' }))
    expect(screen.getByRole('heading', { name: 'Sobre este template' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Sobre' }).getAttribute('aria-current')).toBe('page')
  })

  it('shows a recovery link for unknown routes', () => {
    renderApp('/inexistente')
    expect(screen.getByRole('heading', { name: 'Página não encontrada' })).toBeTruthy()
    fireEvent.click(screen.getByRole('link', { name: 'Voltar ao início' }))
    expect(screen.getByRole('heading', { name: `Bem-vindo ao ${identity.name}` })).toBeTruthy()
  })

  it('restores and persists the theme choice', () => {
    localStorage.setItem('theme', 'dark')
    renderApp()
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Tema claro' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('theme')).toBe('light')
  })
})
