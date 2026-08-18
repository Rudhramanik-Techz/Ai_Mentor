import { Bot, User } from 'lucide-react'
import MarkdownContent from './MarkdownContent'
import SourcesList from './SourcesList'

export default function MessageBubble({ role, content, sources }) {
  const isUser = role === 'user'

  return (
    <div
      className={`flex animate-fade-in-up gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
          isUser
            ? 'bg-slate-700 text-white dark:bg-slate-200 dark:text-slate-900'
            : 'bg-indigo-600 text-white'
        }`}
      >
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>

      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
          isUser
            ? 'bg-indigo-600 text-white'
            : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap leading-relaxed">{content}</p>
        ) : (
          <>
            <MarkdownContent text={content} />
            <SourcesList sources={sources} />
          </>
        )}
      </div>
    </div>
  )
}
