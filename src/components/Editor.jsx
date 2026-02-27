import { useEffect, useRef, useCallback } from 'react'
import { EditorView, keymap, lineNumbers, highlightActiveLineGutter, highlightSpecialChars, drawSelection, dropCursor, rectangularSelection, crosshairCursor, highlightActiveLine } from '@codemirror/view'
import { EditorState, Compartment } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { markdown, markdownLanguage } from '@codemirror/lang-markdown'
import { syntaxHighlighting, indentOnInput, bracketMatching, foldGutter, defaultHighlightStyle, HighlightStyle } from '@codemirror/language'
import { oneDark } from '@codemirror/theme-one-dark'
import { tags } from '@lezer/highlight'

// Custom light theme
const lightTheme = EditorView.theme({
  '&': {
    backgroundColor: '#ffffff',
    color: '#24292e'
  },
  '.cm-content': {
    caretColor: '#24292e',
    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
    fontSize: '14px'
  },
  '.cm-cursor': {
    borderLeftColor: '#24292e'
  },
  '.cm-selectionBackground, ::selection': {
    backgroundColor: '#b3d7ff'
  },
  '.cm-gutters': {
    backgroundColor: '#f6f8fa',
    color: '#6e7781',
    border: 'none'
  }
}, { dark: false })

// Custom dark theme syntax highlighting
const darkHighlightStyle = HighlightStyle.define([
  { tag: tags.heading1, fontWeight: 'bold', fontSize: '1.6em' },
  { tag: tags.heading2, fontWeight: 'bold', fontSize: '1.4em' },
  { tag: tags.heading3, fontWeight: 'bold', fontSize: '1.2em' },
  { tag: tags.heading4, fontWeight: 'bold', fontSize: '1.1em' },
  { tag: tags.strong, fontWeight: 'bold' },
  { tag: tags.emphasis, fontStyle: 'italic' },
  { tag: tags.strikethrough, textDecoration: 'line-through' },
  { tag: tags.link, color: '#79c0ff', textDecoration: 'underline' },
  { tag: tags.url, color: '#79c0ff' },
  { tag: tags.monospace, fontFamily: 'ui-monospace, SFMono-Regular', backgroundColor: 'rgba(110, 118, 129, 0.2)' },
  { tag: tags.quote, color: '#8b949e', fontStyle: 'italic' },
  { tag: tags.list, color: '#f0883e' },
  { tag: tags.meta, color: '#8b949e' }
])

export default function Editor({ content, onChange, theme, wysiwyg }) {
  const editorRef = useRef(null)
  const viewRef = useRef(null)
  const themeCompartment = useRef(new Compartment())

  const updateListener = useCallback((update) => {
    if (update.docChanged) {
      onChange(update.state.doc.toString())
    }
  }, [onChange])

  useEffect(() => {
    if (!editorRef.current) return

    const extensions = [
      lineNumbers(),
      highlightActiveLineGutter(),
      highlightSpecialChars(),
      history(),
      foldGutter(),
      drawSelection(),
      dropCursor(),
      EditorState.allowMultipleSelections.of(true),
      indentOnInput(),
      bracketMatching(),
      rectangularSelection(),
      crosshairCursor(),
      highlightActiveLine(),
      keymap.of([
        ...defaultKeymap,
        ...historyKeymap,
        indentWithTab
      ]),
      markdown({ base: markdownLanguage }),
      EditorView.updateListener.of(updateListener),
      EditorView.lineWrapping,
      themeCompartment.current.of(theme === 'dark' ? [oneDark, syntaxHighlighting(darkHighlightStyle)] : [lightTheme, syntaxHighlighting(defaultHighlightStyle)])
    ]

    const state = EditorState.create({
      doc: content,
      extensions
    })

    viewRef.current = new EditorView({
      state,
      parent: editorRef.current
    })

    return () => {
      viewRef.current?.destroy()
    }
  }, [])

  // Update theme
  useEffect(() => {
    if (viewRef.current) {
      viewRef.current.dispatch({
        effects: themeCompartment.current.reconfigure(
          theme === 'dark' 
            ? [oneDark, syntaxHighlighting(darkHighlightStyle)] 
            : [lightTheme, syntaxHighlighting(defaultHighlightStyle)]
        )
      })
    }
  }, [theme])

  // Sync content from outside
  useEffect(() => {
    if (viewRef.current && content !== viewRef.current.state.doc.toString()) {
      viewRef.current.dispatch({
        changes: { from: 0, to: viewRef.current.state.doc.length, insert: content }
      })
    }
  }, [content])

  return (
    <div className="editor-wrapper" ref={editorRef} />
  )
}