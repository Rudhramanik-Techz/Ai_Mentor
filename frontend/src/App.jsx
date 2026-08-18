import { useEffect, useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Learn from './pages/Learn'
import Practice from './pages/Practice'
import Interview from './pages/Interview'
import ExplainLike from './pages/ExplainLike'
import Architecture from './pages/Architecture'
import { TOPICS } from './prompts/mentorPersonality'

export default function App() {
  const [mode, setMode] = useState('dashboard')
  const [topic, setTopic] = useState(TOPICS[1])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [pendingPrompt, setPendingPrompt] = useState('')
  const [darkMode, setDarkMode] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false,
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  function handleStartPrompt(prompt) {
    setPendingPrompt(prompt)
    setMode('learn')
  }

  return (
    <div className="flex h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Header
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((v) => !v)}
      />

      <div className="flex min-h-0 flex-1">
        <Sidebar
          activeMode={mode}
          onSelectMode={setMode}
          selectedTopic={topic}
          onSelectTopic={setTopic}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          {mode === 'dashboard' && (
            <Dashboard onStartPrompt={handleStartPrompt} onNavigate={setMode} />
          )}
          {mode === 'learn' && (
            <Learn
              topic={topic}
              pendingPrompt={pendingPrompt}
              onConsumePrompt={() => setPendingPrompt('')}
            />
          )}
          {mode === 'practice' && <Practice topic={topic} />}
          {mode === 'interview' && <Interview />}
          {mode === 'explain' && <ExplainLike topic={topic} />}
          {mode === 'architecture' && <Architecture />}
        </main>
      </div>
    </div>
  )
}
