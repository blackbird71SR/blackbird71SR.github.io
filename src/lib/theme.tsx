import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react'

type Theme = 'dark' | 'light'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const listeners = new Set<() => void>()

function getClientTheme(): Theme {
  const stored = window.localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark') return stored
  return document.documentElement.classList.contains('light') ? 'light' : 'dark'
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback)
  const handleStorage = (event: StorageEvent) => {
    if (event.key === 'theme') callback()
  }
  window.addEventListener('storage', handleStorage)
  return () => {
    listeners.delete(callback)
    window.removeEventListener('storage', handleStorage)
  }
}

function applyTheme(next: Theme) {
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(next)
  window.localStorage.setItem('theme', next)
  listeners.forEach((listener) => listener())
}

const getServerTheme = (): Theme => 'dark'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getClientTheme, getServerTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
  }, [theme])

  const setTheme = (next: Theme) => applyTheme(next)
  const toggleTheme = () => applyTheme(theme === 'dark' ? 'light' : 'dark')

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return ctx
}
