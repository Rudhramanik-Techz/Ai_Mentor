import { useEffect, useState } from 'react'
import { GraduationCap, Menu, Moon, Sun } from 'lucide-react'
import { getHealth } from '../services/api'

export default function Header({ onToggleSidebar, darkMode, onToggleDarkMode }) {
  const [backendOnline, setBackendOnline] = useState(null)

  useEffect(() => {
    let cancelled = false
    getHealth()
      .then((data) => {
        if (!cancelled) setBackendOnline(Boolean(data?.groq_configured))
      })
      .catch(() => {
        if (!cancelled) setBackendOnline(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <GraduationCap size={20} />
          </div>
          <div>
            <h1 className="text-base font-semibold leading-tight text-slate-900 dark:text-white sm:text-lg">
              AI Learning Mentor
            </h1>
            <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
              Learn. Practice. Interview. Build.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:flex">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              backendOnline ? 'bg-emerald-500' : 'bg-amber-500'
            } animate-pulse-dot`}
          />
          Backend {backendOnline ? 'Online' : 'Offline'}
        </div>

        <div className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 md:block">
          RAG-powered
        </div>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  )
}
