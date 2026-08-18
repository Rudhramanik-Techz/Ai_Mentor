import { BookOpen, Dumbbell, MessagesSquare, Sparkles } from 'lucide-react'
import { EXAMPLE_PROMPTS } from '../prompts/learningPrompts'

const FEATURES = [
  {
    icon: BookOpen,
    title: 'Learn',
    description: 'Understand concepts through simple explanations, analogies, and examples.',
  },
  {
    icon: Dumbbell,
    title: 'Practice',
    description: 'Test your understanding with AI-generated multiple-choice questions.',
  },
  {
    icon: MessagesSquare,
    title: 'Interview',
    description: 'Simulate real technical interviews and receive detailed feedback.',
  },
]

export default function Dashboard({ onStartPrompt, onNavigate }) {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-10 text-center">
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900 dark:bg-indigo-500/10 dark:text-indigo-300">
          <Sparkles size={13} />
          AI-powered learning mentor
        </div>
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Learn technical concepts.
          <br />
          Practice them. Master the interview.
        </h1>
        <p className="mx-auto max-w-xl text-sm text-slate-500 dark:text-slate-400 sm:text-base">
          An AI-powered learning mentor that adapts explanations, generates practice
          questions, and simulates technical interviews.
        </p>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <Icon size={19} />
            </div>
            <h3 className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">
              {title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-1 text-lg font-semibold text-slate-900 dark:text-white">
          How can I help you learn today?
        </h2>
        <p className="mb-5 text-sm text-slate-500 dark:text-slate-400">
          Ask me to explain a concept, generate practice questions, or prepare you for an
          interview.
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          {EXAMPLE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => onStartPrompt(prompt)}
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-indigo-800 dark:hover:bg-indigo-500/10"
            >
              {prompt}
              <span className="text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-500 dark:text-slate-600">
                →
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-500/10"
          >
            Try Practice mode →
          </button>
          <button
            type="button"
            onClick={() => onNavigate('interview')}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-500/10"
          >
            Try Interview mode →
          </button>
          <button
            type="button"
            onClick={() => onNavigate('architecture')}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            See how it works →
          </button>
        </div>
      </div>
    </div>
  )
}
