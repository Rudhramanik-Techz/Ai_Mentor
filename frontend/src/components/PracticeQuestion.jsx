import { CheckCircle2, XCircle } from 'lucide-react'

const DIFFICULTY_STYLES = {
  easy: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  medium: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  interview: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400',
}

export default function PracticeQuestion({
  index,
  question,
  selected,
  submitted,
  onSelect,
}) {
  const isCorrect = submitted && selected === question.correctAnswer

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-400">Question {index + 1} of 5</span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
            DIFFICULTY_STYLES[question.difficulty] || DIFFICULTY_STYLES.medium
          }`}
        >
          {question.difficulty}
        </span>
      </div>

      <p className="mb-4 text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
        {question.question}
      </p>

      <div className="space-y-2">
        {Object.entries(question.options).map(([key, text]) => {
          const isSelected = selected === key
          const isRight = submitted && key === question.correctAnswer
          const isWrongPick = submitted && isSelected && key !== question.correctAnswer

          return (
            <button
              key={key}
              type="button"
              disabled={submitted}
              onClick={() => onSelect(key)}
              className={`flex w-full items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${
                isRight
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300'
                  : isWrongPick
                    ? 'border-red-400 bg-red-50 text-red-700 dark:border-red-700 dark:bg-red-500/10 dark:text-red-300'
                    : isSelected
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-500/10 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-xs font-semibold">
                {key}
              </span>
              <span className="flex-1">{text}</span>
              {isRight && <CheckCircle2 size={16} className="shrink-0" />}
              {isWrongPick && <XCircle size={16} className="shrink-0" />}
            </button>
          )
        })}
      </div>

      {submitted && (
        <div
          className={`mt-4 rounded-xl px-3.5 py-3 text-sm ${
            isCorrect
              ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300'
              : 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300'
          }`}
        >
          <p className="mb-1 font-semibold">
            {isCorrect ? 'Correct!' : `Incorrect — correct answer is ${question.correctAnswer}`}
          </p>
          <p className="text-slate-600 dark:text-slate-300">{question.explanation}</p>
        </div>
      )}
    </div>
  )
}
