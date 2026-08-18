import { Globe2, Library } from 'lucide-react'
import { useDocuments } from '../context/DocumentsContext'

const OPTIONS = [
  { id: 'general', label: 'General AI', icon: Globe2 },
  { id: 'documents', label: 'My Documents', icon: Library },
]

export default function AnswerModeSelector({ value, onChange }) {
  const { hasDocuments } = useDocuments()

  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        Answer Mode
      </p>
      <div className="flex flex-wrap gap-2">
        {OPTIONS.map(({ id, label, icon: Icon }) => {
          const active = value === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          )
        })}
      </div>
      {value === 'documents' && !hasDocuments && (
        <p className="mt-2 text-xs font-medium text-amber-600 dark:text-amber-400">
          Upload a document first to use My Documents mode.
        </p>
      )}
    </div>
  )
}
