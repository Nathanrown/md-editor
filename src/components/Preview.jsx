import { useEffect, useRef, useMemo } from 'react'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css'

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: function (str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return `<pre class="hljs"><code>${hljs.highlight(str, { language: lang, ignoreIllegals: true }).value}</code></pre>`
      } catch (e) {
        console.error('Highlight error:', e)
      }
    }
    return `<pre class="hljs"><code>${md.utils.escapeHtml(str)}</code></pre>`
  }
})

// 自定义图片渲染
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  const src = token.attrGet('src')
  const alt = token.content || ''
  return `<img src="${src}" alt="${alt}" loading="lazy" style="max-width: 100%; height: auto; border-radius: 4px; margin: 8px 0;">`
}

// 任务列表支持
md.renderer.rules.bullet_list_open = (tokens, idx, options, env, self) => {
  return '<ul class="task-list">\n'
}

export default function Preview({ content }) {
  const containerRef = useRef(null)
  
  const html = useMemo(() => {
    return md.render(content || '')
  }, [content])

  // 处理点击链接
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleClick = (e) => {
      const link = e.target.closest('a')
      if (link && link.href) {
        e.preventDefault()
        window.open(link.href, '_blank', 'noopener,noreferrer')
      }
    }

    container.addEventListener('click', handleClick)
    return () => container.removeEventListener('click', handleClick)
  }, [])

  // 处理图片错误
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleError = (e) => {
      if (e.target.tagName === 'IMG') {
        e.target.style.border = '2px dashed #ccc'
        e.target.style.padding = '20px'
        e.target.alt = '图片加载失败'
      }
    }

    container.addEventListener('error', handleError, true)
    return () => container.removeEventListener('error', handleError, true)
  }, [])

  return (
    <div 
      ref={containerRef}
      className="preview-container"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}