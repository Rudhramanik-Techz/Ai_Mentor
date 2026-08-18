import { useState } from 'react'
import { RotateCcw, Wand2 } from 'lucide-react'
import PracticeQuestion from '../components/PracticeQuestion'
import LoadingIndicator from '../components/LoadingIndicator'
import ErrorBanner from '../components/ErrorBanner'
import AnswerModeSelector from '../components/AnswerModeSelector'
import SourcesList from '../components/SourcesList'
import { askQuestion, ApiError } from '../services/api'
import { extractJson } from '../utils/parseJson'
import { useDocuments } from '../context/DocumentsContext'

export default function Practice({ topic }) {
  const [subtopic, setSubtopic] = useState('')
  const [quiz, setQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [answerMode, setAnswerMode] = useState('general')
  const [sources, setSources] = useState([])
  const { hasDocuments } = useDocuments()

  async function handleGenerate() {
    if (loading) return
    setLoading(true)
    setError('')
    setQuiz(null)
    setAnswers({})
    setSubmitted(false)
    setSources([])

    try {
      const result = await askQuestion({
        question: `Generate 5 practice questions for ${topic}.`,
        mode: answerMode,
        topic,
        subtopic,
        request_type: 'practice',
      })

      if (answerMode === 'documents' && !result.grounded) {
        setError(result.answer)
        return
      }

      const parsed = extractJson(result.answer)
      setQuiz(parsed)
      setSources(result.sources || [])
    } catch (err) {
      if (err instanceof ApiError) setError(err.message)
      else if (err.message?.includes('JSON')) {
        setError('The mentor returned an unexpected format. Please try generating again.')
      } else {
        setError('Unable to reach the AI mentor. Please check the backend and try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const score = quiz
    ? quiz.questions.reduce(
        (acc, q, i) => (answers[i] === q.correctAnswer ? acc + 1 : acc),
        0,
      )
    : 0

  const loadingLabel =
    answerMode === 'documents' && hasDocuments
      ? 'Searching your documents...'
      : 'Generating questions...'

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Practice Mode</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Test your understanding of{' '}
          <span className="font-medium text-indigo-600 dark:text-indigo-400">{topic}</span> with
          AI-generated questions.
        </p>
      </div>

      <div className="mb-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <AnswerModeSelector value={answerMode} onChange={setAnswerMode} />

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Optional focus area
          </label>
          <input
            value={subtopic}
            onChange={(e) => setSubtopic(e.target.value)}
            placeholder={`e.g. ${topic === 'Java' ? 'OOP' : 'a specific subtopic'}`}
            className="mb-4 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <LoadingIndicator label={loadingLabel} />
            ) : (
              <>
                <Wand2 size={16} />
                Generate Practice
              </>
            )}
          </button>
        </div>
      </div>

      {error && <div className="mb-6"><ErrorBanner message={error} /></div>}

      {quiz && (
        <div className="space-y-4">
          {sources.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <SourcesList sources={sources} />
            </div>
          )}

          {quiz.questions.map((q, i) => (
            <PracticeQuestion
              key={i}
              index={i}
              question={q}
              selected={answers[i]}
              submitted={submitted}
              onSelect={(key) => setAnswers((prev) => ({ ...prev, [i]: key }))}
            />
          ))}

          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              disabled={Object.keys(answers).length < quiz.questions.length}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-indigo-600 dark:hover:bg-indigo-700"
            >
              Submit Answers
            </button>
          ) : (
            <div className="animate-fade-in-up rounded-2xl border border-indigo-200 bg-indigo-50 p-5 text-center dark:border-indigo-900 dark:bg-indigo-500/10">
              <p className="text-2xl font-bold text-indigo-700 dark:text-indigo-300">
                Your Score: {score}/{quiz.questions.length}
              </p>
              <p className="mt-1 text-sm text-indigo-600 dark:text-indigo-400">
                Recommended next topic: {quiz.recommendedNextTopic}
              </p>
              <button
                type="button"
                onClick={handleGenerate}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100 dark:text-indigo-300 dark:hover:bg-indigo-500/10"
              >
                <RotateCcw size={13} />
                Generate a new set
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
