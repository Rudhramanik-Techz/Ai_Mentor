import { useState } from 'react'
import { Flag, Play, RotateCcw } from 'lucide-react'
import ModeSelector from '../components/ModeSelector'
import InterviewPanel from '../components/InterviewPanel'
import ErrorBanner from '../components/ErrorBanner'
import AnswerModeSelector from '../components/AnswerModeSelector'
import { INTERVIEW_DIFFICULTIES } from '../prompts/interviewPrompts'
import { askQuestion, ApiError } from '../services/api'
import { extractJson } from '../utils/parseJson'
import { useDocuments } from '../context/DocumentsContext'

const INTERVIEW_TOPICS = ['Java', 'DSA', 'SQL', 'AI / ML', 'Computer Networks', 'Operating Systems']

function friendlyError(err, setError) {
  if (err instanceof ApiError) setError(err.message)
  else setError('Unable to reach the AI mentor. Please check the backend and try again.')
}

export default function Interview() {
  const [phase, setPhase] = useState('setup')
  const [topic, setTopic] = useState(INTERVIEW_TOPICS[0])
  const [difficulty, setDifficulty] = useState('Beginner')
  const [answerMode, setAnswerMode] = useState('general')
  const [session, setSession] = useState([])
  const [answer, setAnswer] = useState('')
  const [loadingQuestion, setLoadingQuestion] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const { hasDocuments } = useDocuments()

  async function fetchNextQuestion(askedSoFar) {
    setLoadingQuestion(true)
    setError('')
    try {
      const result = await askQuestion({
        question: 'Ask the next interview question.',
        mode: answerMode,
        topic,
        difficulty,
        asked_so_far: askedSoFar,
        request_type: 'interview_question',
      })

      if (answerMode === 'documents' && !result.grounded) {
        setError(result.answer)
        return
      }

      const { question } = extractJson(result.answer)
      setSession((prev) => [
        ...prev,
        { question, answer: '', evaluation: null, sources: result.sources || [] },
      ])
      setAnswer('')
    } catch (err) {
      friendlyError(err, setError)
    } finally {
      setLoadingQuestion(false)
    }
  }

  async function handleStart() {
    setSession([])
    setPhase('interviewing')
    await fetchNextQuestion([])
  }

  async function handleSubmitAnswer() {
    const current = session[session.length - 1]
    if (!current || submitting) return
    setSubmitting(true)
    setError('')

    try {
      const result = await askQuestion({
        question: 'Evaluate my answer.',
        mode: answerMode,
        topic,
        difficulty,
        interview_question: current.question,
        student_answer: answer,
        request_type: 'interview_evaluate',
      })

      if (answerMode === 'documents' && !result.grounded) {
        setError(result.answer)
        return
      }

      const evaluation = extractJson(result.answer)
      setSession((prev) =>
        prev.map((item, i) =>
          i === prev.length - 1 ? { ...item, answer, evaluation } : item,
        ),
      )
    } catch (err) {
      friendlyError(err, setError)
    } finally {
      setSubmitting(false)
    }
  }

  function handleNext() {
    fetchNextQuestion(session.map((s) => s.question))
  }

  function handleEnd() {
    setPhase('summary')
  }

  function handleRestart() {
    setPhase('setup')
    setSession([])
    setAnswer('')
    setError('')
  }

  const answeredQuestions = session.filter((s) => s.evaluation)
  const totalScore = answeredQuestions.reduce((acc, s) => acc + (s.evaluation?.score || 0), 0)
  const averageScore = answeredQuestions.length
    ? (totalScore / answeredQuestions.length).toFixed(1)
    : 0

  const loadingLabel =
    answerMode === 'documents' && hasDocuments
      ? 'Searching your documents...'
      : 'Preparing your next question...'

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Interview Mode</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Simulate a real technical interview and get detailed feedback on each answer.
        </p>
      </div>

      {phase === 'setup' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <ModeSelector label="Topic" options={INTERVIEW_TOPICS} value={topic} onChange={setTopic} />
          <ModeSelector
            label="Difficulty"
            options={INTERVIEW_DIFFICULTIES}
            value={difficulty}
            onChange={setDifficulty}
          />
          <AnswerModeSelector value={answerMode} onChange={setAnswerMode} />

          {error && <ErrorBanner message={error} />}

          <button
            type="button"
            onClick={handleStart}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            <Play size={16} />
            Start Interview
          </button>
        </div>
      )}

      {phase === 'interviewing' && session.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              {topic} · {difficulty}
            </span>
            <button
              type="button"
              onClick={handleEnd}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <Flag size={13} />
              End Interview
            </button>
          </div>

          {error && <ErrorBanner message={error} />}

          <InterviewPanel
            questionNumber={session.length}
            question={session[session.length - 1].question}
            sources={session[session.length - 1].sources}
            answer={answer}
            onAnswerChange={setAnswer}
            onSubmit={handleSubmitAnswer}
            submitting={submitting}
            evaluation={session[session.length - 1].evaluation}
            loadingQuestion={loadingQuestion}
            loadingLabel={loadingLabel}
            onNext={handleNext}
          />
        </div>
      )}

      {phase === 'summary' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6 text-center dark:border-indigo-900 dark:bg-indigo-500/10">
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Interview Summary — {topic} ({difficulty})
            </p>
            <p className="mt-1 text-3xl font-bold text-indigo-700 dark:text-indigo-300">
              {averageScore}/10 average
            </p>
            <p className="mt-1 text-sm text-indigo-600 dark:text-indigo-400">
              {answeredQuestions.length} question{answeredQuestions.length === 1 ? '' : 's'} answered
            </p>
            <button
              type="button"
              onClick={handleRestart}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-medium text-indigo-700 shadow-sm hover:bg-indigo-100 dark:bg-slate-900 dark:text-indigo-300 dark:hover:bg-slate-800"
            >
              <RotateCcw size={13} />
              New Interview
            </button>
          </div>

          {answeredQuestions.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-1 flex items-center justify-between">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Q{i + 1}: {item.question}
                </span>
                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {item.evaluation.score}/10
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
