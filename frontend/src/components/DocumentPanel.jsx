import { useRef } from 'react'
import { CheckCircle2, FileText, Trash2, UploadCloud } from 'lucide-react'
import { useDocuments } from '../context/DocumentsContext'

export default function DocumentPanel() {
  const { documents, uploading, uploadProgress, error, upload, remove, clearError } =
    useDocuments()
  const inputRef = useRef(null)

  async function handleFileChange(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      return
    }
    try {
      await upload(file)
    } catch {
      // error state is surfaced via context
    }
  }

  return (
    <div>
      <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        Knowledge Base
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => !uploading && inputRef.current?.click()}
        disabled={uploading}
        className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-indigo-300 bg-indigo-50 px-3 py-2.5 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-70 dark:border-indigo-800 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
      >
        <UploadCloud size={16} />
        {uploading ? `Uploading... ${uploadProgress}%` : 'Upload Document'}
      </button>

      {uploading && (
        <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}

      {error && (
        <button
          type="button"
          onClick={clearError}
          className="mb-3 block w-full rounded-lg bg-red-50 px-2.5 py-2 text-left text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300"
        >
          {error}
        </button>
      )}

      {documents.length === 0 && !uploading ? (
        <p className="px-1 text-xs text-slate-400 dark:text-slate-500">
          No documents indexed yet. Upload a PDF to enable My Documents mode.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {documents.map((doc) => (
            <li
              key={doc.id}
              className="group flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-800 dark:bg-slate-900"
            >
              <FileText size={15} className="shrink-0 text-indigo-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-slate-700 dark:text-slate-200">
                  {doc.filename}
                </p>
                <p className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={11} />
                  Indexed · {doc.chunk_count} chunks
                </p>
              </div>
              <button
                type="button"
                onClick={() => remove(doc.id)}
                aria-label={`Remove ${doc.filename}`}
                className="shrink-0 rounded-lg p-1.5 text-slate-400 opacity-0 transition-opacity hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 dark:hover:bg-red-950/40 dark:hover:text-red-400"
              >
                <Trash2 size={13} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
