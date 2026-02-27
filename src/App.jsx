import { useState, useEffect, useCallback } from 'react'
import Editor from './components/Editor'
import Preview from './components/Preview'
import Sidebar from './components/Sidebar'
import Toolbar from './components/Toolbar'
import Outline from './components/Outline'
import './App.css'

const STORAGE_KEY = 'md-editor-files'

function App() {
  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : [{
      id: 'default',
      name: 'Untitled.md',
      content: '# Welcome to MD Editor\n\nStart writing your **markdown** here!\n\n## Features\n\n- Real-time preview\n- Syntax highlighting\n- Export to HTML/PDF\n- Dark/Light themes\n- File management\n\n> Tip: Use Ctrl+S to save manually (auto-save is enabled)\n\n```\nconsole.log("Hello, MD Editor!")\n```'
    }]
  })
  
  const [activeFileId, setActiveFileId] = useState(files[0]?.id || null)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('md-editor-theme') || 'light'
  })
  const [viewMode, setViewMode] = useState('split') // 'split' | 'preview' | 'source' | 'wysiwyg'
  const [showSidebar, setShowSidebar] = useState(true)
  const [showOutline, setShowOutline] = useState(true)
  
  const activeFile = files.find(f => f.id === activeFileId)

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(files))
  }, [files])

  useEffect(() => {
    localStorage.setItem('md-editor-theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const updateContent = useCallback((content) => {
    setFiles(prev => prev.map(f => 
      f.id === activeFileId ? { ...f, content } : f
    ))
  }, [activeFileId])

  const createFile = (fileData = null) => {
    const newFile = fileData || {
      id: `file-${Date.now()}`,
      name: 'Untitled.md',
      content: ''
    }
    setFiles(prev => [...prev, newFile])
    setActiveFileId(newFile.id)
  }

  const deleteFile = (id) => {
    if (files.length === 1) return
    setFiles(prev => prev.filter(f => f.id !== id))
    if (activeFileId === id) {
      setActiveFileId(files.find(f => f.id !== id)?.id)
    }
  }

  const renameFile = (id, name) => {
    setFiles(prev => prev.map(f => 
      f.id === id ? { ...f, name } : f
    ))
  }

  return (
    <div className={`app ${theme}`}>
      {showSidebar && (
        <Sidebar
          files={files}
          activeFileId={activeFileId}
          onSelect={setActiveFileId}
          onCreate={createFile}
          onDelete={deleteFile}
          onRename={renameFile}
        />
      )}
      
      <main className="main-content">
        <Toolbar
          theme={theme}
          setTheme={setTheme}
          viewMode={viewMode}
          setViewMode={setViewMode}
          showSidebar={showSidebar}
          setShowSidebar={setShowSidebar}
          showOutline={showOutline}
          setShowOutline={setShowOutline}
          activeFile={activeFile}
          files={files}
          setFiles={setFiles}
        />
        
        <div className="editor-container">
          {(viewMode === 'split' || viewMode === 'source') && (
            <Editor
              content={activeFile?.content || ''}
              onChange={updateContent}
              theme={theme}
            />
          )}
          
          {(viewMode === 'split' || viewMode === 'preview') && (
            <Preview
              content={activeFile?.content || ''}
            />
          )}
          
          {viewMode === 'wysiwyg' && (
            <Editor
              content={activeFile?.content || ''}
              onChange={updateContent}
              theme={theme}
              wysiwyg
            />
          )}
        </div>
      </main>
      
      {showOutline && (
        <Outline content={activeFile?.content || ''} />
      )}
    </div>
  )
}

export default App