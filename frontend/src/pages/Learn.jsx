import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import ChatWindow from '../components/ChatWindow'
import AnswerModeSelector from '../components/AnswerModeSelector'
import { askQuestion, ApiError } from '../services/api'
import { useDocuments } from '../context/DocumentsContext'

export default function Learn({ topic, pendingPrompt, onConsumePrompt }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [answerMode, setAnswerMode] = useState('general')
  const autoSentRef = useRef(false)
  const { hasDocuments } = useDocuments()

  async function handleSend(text) {
    const content = (text ?? input).trim()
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
        request_type: 'chat',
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

  useEffect(() => {
    if (pendingPrompt && !autoSentRef.current) {
      autoSentRef.current = true
      handleSend(pendingPrompt)
      onConsumePrompt?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt])

  const loadingLabel =
    answerMode === 'documents' && hasDocuments ? 'Searching your documents...' : 'Thinking...'

  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col">
      <div className="mb-4 space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Learn Mode</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Topic: <span className="font-medium text-indigo-600 dark:text-indigo-400">{topic}</span>
            {' — '}ask about any concept and get a structured explanation.
          </p>
        </div>
        <AnswerModeSelector value={answerMode} onChange={setAnswerMode} />
      </div>

      {messages.length === 0 && !loading && (
        <div className="mb-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          Try asking: <span className="font-medium text-slate-700 dark:text-slate-200">"Explain {topic === 'AI / ML' ? 'a neural network' : 'a core ' + topic + ' concept'}"</span>
        </div>
      )}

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
          placeholder={`Ask about a ${topic} concept...`}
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
