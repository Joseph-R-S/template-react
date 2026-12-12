import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { identity, navigation } from './config'

function initialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // The application still works when storage is unavailable.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Theme selection remains available for the current session.
    }
  }, [theme])

  useEffect(() => {
    document.title = identity.name
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-3 font-bold">
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-600 text-white">{identity.initials}</span>
            {identity.name}
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <nav aria-label="Navegação principal" className="flex flex-wrap gap-1">
              {navigation.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'}
                  className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
              {theme === 'light' ? 'Tema escuro' : 'Tema claro'}
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
        {identity.name} · Base para seu próximo projeto
      </footer>
    </div>
  )
}

function Home() {
  return (
    <section className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">Comece por aqui</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Bem-vindo ao {identity.name}</h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{identity.description}</p>
      <Link to="/sobre" className="mt-6 inline-block rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">Conheça a base</Link>
    </section>
  )
}

function About() {
  return (
    <section className="max-w-3xl">
      <h1 className="text-3xl font-bold">Sobre este template</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-300">Uma base com React, Vite e Tailwind CSS para criar sua aplicação. Personalize a identidade, as rotas e as telas para seu projeto.</p>
    </section>
  )
}

function NotFound() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Página não encontrada</h1>
      <Link to="/" className="mt-4 inline-block text-indigo-700 underline dark:text-indigo-300">Voltar ao início</Link>
    </section>
  )
}

export default App
