function parseInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>
    }
    return part
  })
}

function renderBlocks(text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let i = 0
  let listBuffer = []
  let listType = null

  const flushList = () => {
    if (listBuffer.length === 0) return
    const Tag = listType === 'ol' ? 'ol' : 'ul'
    blocks.push(
      <Tag key={`list-${blocks.length}`}>
        {listBuffer.map((item, idx) => (
          <li key={idx}>{parseInline(item)}</li>
        ))}
      </Tag>,
    )
    listBuffer = []
    listType = null
  }

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim().startsWith('```')) {
      const codeLines = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i += 1
      }
      i += 1
      flushList()
      blocks.push(
        <pre key={`code-${blocks.length}`}>
          <code>{codeLines.join('\n')}</code>
        </pre>,
      )
      continue
    }

    const heading = line.match(/^###\s+(.*)/)
    if (heading) {
      flushList()
      blocks.push(<h3 key={`h-${blocks.length}`}>{heading[1]}</h3>)
      i += 1
      continue
    }

    const bullet = line.match(/^[-*]\s+(.*)/)
    if (bullet) {
      if (listType !== 'ul') flushList()
      listType = 'ul'
      listBuffer.push(bullet[1])
      i += 1
      continue
    }

    const numbered = line.match(/^\d+[.)]\s+(.*)/)
    if (numbered) {
      if (listType !== 'ol') flushList()
      listType = 'ol'
      listBuffer.push(numbered[1])
      i += 1
      continue
    }

    if (line.trim() === '') {
      flushList()
      i += 1
      continue
    }

    flushList()
    blocks.push(<p key={`p-${blocks.length}`}>{parseInline(line)}</p>)
    i += 1
  }

  flushList()
  return blocks
}

export default function MarkdownContent({ text }) {
  return <div className="markdown-content">{renderBlocks(text || '')}</div>
}
