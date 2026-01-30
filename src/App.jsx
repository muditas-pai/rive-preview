import { useState, useCallback } from 'react'
import { useRive } from '@rive-app/react-canvas'
import './App.css'

function RivePreview({ src }) {
  const { RiveComponent } = useRive({
    src,
    autoplay: true,
  })

  return (
    <div className="rive-container">
      <RiveComponent />
    </div>
  )
}

function App() {
  const [riveFile, setRiveFile] = useState(null)
  const [fileName, setFileName] = useState('')
  const [isDragging, setIsDragging] = useState(false)

  const handleFile = useCallback((file) => {
    if (file && file.name.endsWith('.riv')) {
      const url = URL.createObjectURL(file)
      setRiveFile(url)
      setFileName(file.name)
    }
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }, [handleFile])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleFileInput = useCallback((e) => {
    const file = e.target.files[0]
    handleFile(file)
  }, [handleFile])

  const handleClear = useCallback(() => {
    if (riveFile) {
      URL.revokeObjectURL(riveFile)
    }
    setRiveFile(null)
    setFileName('')
  }, [riveFile])

  return (
    <div className="app">
      <header>
        <h1>Rive Preview</h1>
        {fileName && (
          <div className="file-info">
            <span>{fileName}</span>
            <button onClick={handleClear} className="clear-btn">Clear</button>
          </div>
        )}
      </header>

      {riveFile ? (
        <RivePreview src={riveFile} />
      ) : (
        <div
          className={`dropzone ${isDragging ? 'dragging' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="dropzone-content">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <p>Drag and drop a .riv file here</p>
            <span>or</span>
            <label className="file-input-label">
              Browse Files
              <input
                type="file"
                accept=".riv"
                onChange={handleFileInput}
                hidden
              />
            </label>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
