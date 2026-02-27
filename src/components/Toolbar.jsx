import { useState, useRef } from 'react'
import html2pdf from 'html2pdf.js'
import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({ html: true, linkify: true })

export default function Toolbar({ 
  theme, setTheme, 
  viewMode, setViewMode,
  showSidebar, setShowSidebar,
  showOutline, setShowOutline,
  activeFile, files, setFiles
}) {
  const fileInputRef = useRef(null)

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const exportMarkdown = () => {
    if (!activeFile) return
    const blob = new Blob([activeFile.content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = activeFile.name
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportHTML = () => {
    if (!activeFile) return
    const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${activeFile.name.replace('.md', '')}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.6; }
    pre { background: #f6f8fa; padding: 16px; border-radius: 6px; overflow-x: auto; }
    code { font-family: ui-monospace, SFMono-Regular, monospace; }
    blockquote { border-left: 4px solid #ddd; margin: 0; padding-left: 16px; color: #666; }
    img { max-width: 100%; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
  </style>
</head>
<body>
${md.render(activeFile.content)}
</body>
</html>`
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = activeFile.name.replace('.md', '.html')
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportPDF = () => {
    if (!activeFile) return
    const element = document.createElement('div')
    element.innerHTML = md.render(activeFile.content)
    element.style.padding = '20px'
    element.style.fontFamily = '-apple-system, BlinkMacSystemFont, sans-serif'
    
    const opt = {
      margin: 1,
      filename: activeFile.name.replace('.md', '.pdf'),
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    }
    
    html2pdf().set(opt).from(element).save()
  }

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file || !activeFile) return
    
    const reader = new FileReader()
    reader.onload = (ev) => {
      const base64 = ev.target?.result
      const imageMarkdown = `\n\n![${file.name}](${base64})\n\n`
      // 这里需要通知 App 更新内容，简化处理用 prompt
      const newContent = activeFile.content + imageMarkdown
      setFiles(files.map(f => f.id === activeFile.id ? { ...f, content: newContent } : f))
    }
    reader.readAsDataURL(file)
  }

  const viewModes = [
    { key: 'split', label: '⬜ 分栏', title: '分栏视图' },
    { key: 'source', label: '📝 源码', title: '源码视图' },
    { key: 'preview', label: '👁️ 预览', title: '预览视图' },
  ]

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <button 
          className="toolbar-btn toggle-btn"
          onClick={() => setShowSidebar(!showSidebar)}
          title={showSidebar ? '隐藏侧栏' : '显示侧栏'}
        >
          {showSidebar ? '◀' : '▶'}
        </button>
        
        <h1 className="toolbar-title">MD Editor</h1>
      </div>

      <div className="toolbar-center">
        <div className="view-modes">
          {viewModes.map(mode => (
            <button
              key={mode.key}
              className={`view-btn ${viewMode === mode.key ? 'active' : ''}`}
              onClick={() => setViewMode(mode.key)}
              title={mode.title}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className="toolbar-right">
        <button 
          className="toolbar-btn"
          onClick={() => fileInputRef.current?.click()}
          title="插入图片"
        >
          🖼️
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ display: 'none' }}
        />

        <button className="toolbar-btn" onClick={exportMarkdown} title="导出 MD">
          💾
        </button>
        <button className="toolbar-btn" onClick={exportHTML} title="导出 HTML">
          🌐
        </button>
        <button className="toolbar-btn" onClick={exportPDF} title="导出 PDF">
          📄
        </button>

        <button 
          className="toolbar-btn"
          onClick={() => setShowOutline(!showOutline)}
          title={showOutline ? '隐藏大纲' : '显示大纲'}
        >
          📋
        </button>

        <button 
          className="toolbar-btn theme-btn"
          onClick={toggleTheme}
          title={theme === 'light' ? '切换暗色' : '切换亮色'}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </div>
  )
}