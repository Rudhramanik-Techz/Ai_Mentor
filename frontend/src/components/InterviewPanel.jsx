import { ArrowRight, MessageSquareText, Send } from 'lucide-react'
import LoadingIndicator from './LoadingIndicator'
import SourcesList from './SourcesList'

export default function InterviewPanel({
  questionNumber,
  question,
  sources,
  answer,
  onAnswerChange,
  onSubmit,
  submitting,
  evaluation,
  loadingQuestion,
  loadingLabel,
  onNext,
}) {
  if (loadingQuestion) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <LoadingIndicator label={loadingLabel || 'Preparing your next question...'} />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-indigo-500">
          <MessageSquareText size={15} />
          Interview Question {questionNumber}
        </div>
        <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
          {question}
        </p>
        <SourcesList sources={sources} />
      </div>

      {!evaluation && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <textarea
            value={answer}
            onChange={(e) => onAnswerChange(e.target.value)}
            rows={5}
            placeholder="Type your answer here..."
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              disabled={submitting || answer.trim().length === 0}
              onClick={onSubmit}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? (
                <LoadingIndicator label="Evaluating..." />
              ) : (
                <>
                  <Send size={15} />
                  Submit Answer
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {evaluation && (
        <div className="animate-fade-in-up space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Score</span>
            <span className="rounded-full bg-indigo-600 px-3 py-1 text-sm font-bold text-white">
              {evaluation.score}/10
            </span>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
              What You Got Right
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {evaluation.whatYouGotRight?.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-400">
              What You Missed
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {evaluation.whatYouMissed?.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
              Better Answer
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {evaluation.betterAnswer}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <span className="font-semibold text-slate-800 dark:text-slate-100">Interview Tip: </span>
            {evaluation.interviewTip}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onNext}
              className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
            >
              Next Question
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
