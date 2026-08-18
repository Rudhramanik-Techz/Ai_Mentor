import { useState } from 'react'
import { Send } from 'lucide-react'
import ChatWindow from '../components/ChatWindow'
import ModeSelector from '../components/ModeSelector'
import AnswerModeSelector from '../components/AnswerModeSelector'
import { EXPLAIN_LIKE_OPTIONS } from '../prompts/explainLikePrompts'
import { askQuestion, ApiError } from '../services/api'
import { useDocuments } from '../context/DocumentsContext'

export default function ExplainLike({ topic }) {
  const [audience, setAudience] = useState('beginner')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [answerMode, setAnswerMode] = useState('general')
  const { hasDocuments } = useDocuments()

  async function handleSend() {
    const content = input.trim()
    if (!content || loading) return

    setInput('')
    setError('')
    const nextMessages = [...messages, { role: 'user', content }]
    setMessages(nextMessages)
    setLoading(true)

    try {
      const result = await askQuestion({
        question: content,
        mode: answerMode,
        topic,
        teaching_level: audience,
        request_type: 'explain',
      })
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: result.answer, sources: result.sources },
      ])
    } catch (err) {
      if (err instanceof ApiError) setError(err.message)
      else setError('Unable to reach the AI mentor. Please check the backend and try again.')
    } finally {
      setLoading(false)
    }
  }

  const loadingLabel =
    answerMode === 'documents' && hasDocuments ? 'Searching your documents...' : 'Thinking...'

  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col">
      <div className="mb-4 space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Explain Like...</h2>
          <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
            Adaptive teaching — the same concept, explained differently for different audiences.
          </p>
          <ModeSelector
            options={EXPLAIN_LIKE_OPTIONS}
            value={audience}
            onChange={setAudience}
            getKey={(opt) => opt.id}
            getLabel={(opt) => opt.label}
          />
        </div>
        <AnswerModeSelector value={answerMode} onChange={setAnswerMode} />
      </div>

      <ChatWindow messages={messages} loading={loading} error={error} loadingLabel={loadingLabel} />

      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSend()
        }}
        className="mt-4 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Explain this concept like..."
          className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100"
        />
        <button
          type="submit"
          disabled={loading || input.trim().length === 0}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Send"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  )
}
