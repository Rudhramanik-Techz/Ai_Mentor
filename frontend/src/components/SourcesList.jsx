import { FileText } from 'lucide-react'

export default function SourcesList({ sources }) {
  if (!sources || sources.length === 0) return null

  return (
    <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
        Sources
      </p>
      <div className="flex flex-col gap-1">
        {sources.map((source, i) => (
          <div
            key={`${source.document}-${source.page}-${i}`}
            className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
          >
            <FileText size={12} className="shrink-0 text-indigo-500" />
            <span className="font-medium text-slate-600 dark:text-slate-300">{source.document}</span>
            {source.page != null && <span>— Page {source.page}</span>}
          </div>
        ))}
      </div>
    </div>
  )
}
