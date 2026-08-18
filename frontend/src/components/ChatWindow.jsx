import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import LoadingIndicator from './LoadingIndicator'
import ErrorBanner from './ErrorBanner'

export default function ChatWindow({ messages, loading, error, loadingLabel }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  return (
    <div className="flex-1 space-y-5 overflow-y-auto px-1 py-2">
      {messages.map((message, index) => (
        <MessageBubble
          key={index}
          role={message.role}
          content={message.content}
          sources={message.sources}
        />
      ))}

      {loading && (
        <div className="flex gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600" />
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
            <LoadingIndicator label={loadingLabel} />
          </div>
        </div>
      )}

      {error && <ErrorBanner message={error} />}

      <div ref={bottomRef} />
    </div>
  )
}
