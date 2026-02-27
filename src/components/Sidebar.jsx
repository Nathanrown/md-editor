import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

export default function Sidebar({ files, activeFileId, onSelect, onCreate, onDelete, onRename }) {
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')

  const handleRename = (id) => {
    if (editName.trim()) {
      onRename(id, editName.trim())
    }
    setEditingId(null)
    setEditName('')
  }

  const handleKeyDown = (e, id) => {
    if (e.key === 'Enter') {
      handleRename(id)
    } else if (e.key === 'Escape') {
      setEditingId(null)
      setEditName('')
    }
  }

  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.md,.markdown,.txt'
    input.multiple = true
    input.onchange = async (e) => {
      const fileList = e.target.files
      for (const file of fileList) {
        const text = await file.text()
        const newFile = {
          id: `imported-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          name: file.name,
          content: text
        }
        onSelect(newFile.id)
      }
    }
    input.click()
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>📄 文件</h2>
        <div className="sidebar-actions">
          <button onClick={handleImport} title="导入文件" className="icon-btn">
            📥
          </button>
          <button onClick={onCreate} title="新建文件" className="icon-btn">
            ➕
          </button>
        </div>
      </div>
      
      <ul className="file-list">
        {files.map(file => (
          <li 
            key={file.id}
            className={`file-item ${file.id === activeFileId ? 'active' : ''}`}
            onClick={() => onSelect(file.id)}
          >
            {editingId === file.id ? (
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onBlur={() => handleRename(file.id)}
                onKeyDown={(e) => handleKeyDown(e, file.id)}
                autoFocus
                className="rename-input"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <>
                <span 
                  className="file-name"
                  onDoubleClick={(e) => {
                    e.stopPropagation()
                    setEditingId(file.id)
                    setEditName(file.name)
                  }}
                >
                  {file.name}
                </span>
                <span className="file-actions">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      setEditingId(file.id)
                      setEditName(file.name)
                    }}
                    className="file-action-btn"
                    title="重命名"
                  >
                    ✏️
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      if (files.length > 1) {
                        onDelete(file.id)
                      }
                    }}
                    className="file-action-btn delete"
                    title="删除"
                    disabled={files.length <= 1}
                  >
                    🗑️
                  </button>
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
    </aside>
  )
}