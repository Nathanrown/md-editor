import { useMemo } from 'react'

export default function Outline({ content }) {
  const headings = useMemo(() => {
    if (!content) return []
    
    const regex = /^(#{1,6})\s+(.+)$/gm
    const matches = []
    let match
    
    while ((match = regex.exec(content)) !== null) {
      matches.push({
        level: match[1].length,
        text: match[2].trim(),
        id: `heading-${matches.length}`
      })
    }
    
    return matches
  }, [content])

  const scrollToHeading = (index) => {
    const heading = document.querySelectorAll('.preview-container h1, .preview-container h2, .preview-container h3, .preview-container h4, .preview-container h5, .preview-container h6')[index]
    if (heading) {
      heading.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  if (headings.length === 0) {
    return (
      <aside className="outline">
        <div className="outline-header">
          <h3>📑 大纲</h3>
        </div>
        <div className="outline-empty">
          暂无标题
        </div>
      </aside>
    )
  }

  return (
    <aside className="outline">
      <div className="outline-header">
        <h3>📑 大纲</h3>
        <span className="outline-count">{headings.length}</span>
      </div>
      <ul className="outline-list">
        {headings.map((heading, index) => (
          <li
            key={index}
            className={`outline-item level-${heading.level}`}
            onClick={() => scrollToHeading(index)}
          >
            <span className="outline-bullet">{'•'.repeat(heading.level)}</span>
            <span className="outline-text">{heading.text}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}