import {
  ArrowDown,
  Braces,
  Cpu,
  Database,
  FileSearch,
  LayoutPanelLeft,
  MessageCircle,
  Server,
  User,
} from 'lucide-react'

const STEPS = [
  { icon: User, title: 'Student', detail: 'Selects a mode, topic, and asks a question — optionally in "My Documents" mode.' },
  { icon: LayoutPanelLeft, title: 'React Frontend', detail: 'Manages UI state and calls the FastAPI backend through src/services/api.js. No API keys live here.' },
  { icon: Server, title: 'FastAPI Backend', detail: 'Receives the request, builds the right system prompt, and orchestrates retrieval + the LLM call.' },
  { icon: FileSearch, title: 'RAG Retrieval', detail: 'The question is embedded (Sentence Transformers) and matched against a FAISS index of your uploaded PDF chunks.' },
  { icon: Braces, title: 'Grounded Prompt', detail: 'The most relevant chunks are inserted into the prompt as DOCUMENT CONTEXT alongside the mode-specific instructions.' },
  { icon: Cpu, title: 'Groq LLM', detail: 'The backend — never the browser — sends the prompt to Groq using the server-side GROQ_API_KEY.' },
  { icon: MessageCircle, title: 'Answer + Sources', detail: 'FastAPI returns the answer plus the source document/page for every chunk that was used.' },
]

export default function Architecture() {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">How It Works</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          A look at the current RAG-powered architecture behind AI Learning Mentor.
        </p>
      </div>

      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-1">
          {STEPS.map(({ icon: Icon, title, detail }, i) => (
            <div key={title} className="w-full">
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <Icon size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{detail}</p>
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex justify-center py-1.5 text-slate-300 dark:text-slate-700">
                  <ArrowDown size={16} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300">
        <p className="mb-1.5 flex items-center gap-1.5 font-semibold">
          <Database size={15} />
          The Groq API key never reaches the browser.
        </p>
        <p>
          It lives only in <code>backend/.env</code> and is used exclusively by the FastAPI
          server. Uploaded PDFs are chunked, embedded, and kept in an in-memory FAISS index for
          this session only — restarting the backend clears them. This is intentional for a
          local prototype; there is no database, authentication, or persistent storage.
        </p>
      </div>
    </div>
  )
}
