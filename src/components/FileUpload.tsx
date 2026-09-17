/**
 * File upload / drag and drop component
 */

import { useRef, useState, useEffect } from 'react'
import { useFileUpload } from '../hooks/useFileUpload'
import { UploadIcon, FileIcon, TrashIcon, ShieldIcon, InfoIcon, ErrorIcon, WarningIcon } from './ui/Icons'

interface FileUploadProps {
  onFileSelect: (file: File) => void
  disabled?: boolean
}

export function FileUpload({ onFileSelect, disabled = false }: FileUploadProps) {
  const {
    file,
    fileName,
    fileSize,
    error,
    fileInputRef,
    handleDrop,
    handleDragOver,
    handleInputChange,
    clearFile,
    clearError,
  } = useFileUpload()

  const [isDragActive, setIsDragActive] = useState(false)
  const dropZoneRef = useRef<HTMLDivElement>(null)

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!disabled) {
      setIsDragActive(true)
    }
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!disabled) {
      // Only deactivate if leaving the drop zone entirely
      if (dropZoneRef.current && !dropZoneRef.current.contains(e.relatedTarget as Node)) {
        setIsDragActive(false)
      }
    }
  }

  const handleDropWrapper = (e: React.DragEvent) => {
    setIsDragActive(false)
    if (!disabled) {
      handleDrop(e)
    }
  }

  const handleDragOverWrapper = (e: React.DragEvent) => {
    if (!disabled) {
      handleDragOver(e)
    }
  }

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
      e.preventDefault()
      fileInputRef.current?.click()
    }
  }

  // Call onFileSelect when file changes
  useEffect(() => {
    if (file) {
      onFileSelect(file)
    }
  }, [file, onFileSelect])

  if (file) {
    return (
      <div className="animate-slide-up" role="status" aria-live="polite">
        <div className="card p-5">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center">
              <FileIcon size={28} className="text-primary-600" aria-hidden={true} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-body-md font-medium text-surface-900 truncate" title={fileName}>
                    {fileName}
                  </p>
                  <p className="text-body-sm text-surface-500 mt-0.5">{fileSize}</p>
                </div>
                <button
                  type="button"
                  onClick={clearFile}
                  disabled={disabled}
                  className="flex-shrink-0 p-2 rounded-lg text-surface-400 hover:text-surface-600 hover:bg-surface-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  aria-label="Remove file"
                >
                  <TrashIcon aria-hidden={true} />
                </button>
              </div>
              {error && (
                <p className="mt-2 text-body-sm text-red-600 flex items-center gap-1.5" role="alert">
                  <WarningIcon size={16} aria-hidden={true} />
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div
        ref={dropZoneRef}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOverWrapper}
        onDrop={handleDropWrapper}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label="Upload Word document"
        aria-describedby="upload-hint"
        className={`drop-zone cursor-pointer ${isDragActive ? 'drop-zone-active' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleInputChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={disabled}
          aria-hidden={true}
        />

        <div className="space-y-4">
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center">
              <UploadIcon size={32} className="text-primary-600" aria-hidden={true} />
            </div>
            <div className="text-center">
              <p className="text-heading-md font-semibold text-surface-900">Drop your Word file here</p>
              <p className="text-body-md text-surface-500 mt-1">or</p>
              <span className="btn-primary inline-flex items-center gap-2">
                <UploadIcon size={18} aria-hidden={true} />
                Choose File
              </span>
            </div>
          </div>

          <p id="upload-hint" className="text-body-sm text-surface-500 text-center">
            <span className="font-medium">DOCX</span> files up to 50MB
          </p>

          <div className="flex items-center justify-center gap-3 text-body-sm text-surface-500 pt-2 border-t border-surface-200">
            <span className="flex items-center gap-1.5">
              <ShieldIcon size={16} aria-hidden={true} />
              Files never leave your device
            </span>
            <span className="flex items-center gap-1.5">
              <InfoIcon size={16} aria-hidden={true} />
              100% browser-based conversion
            </span>
          </div>
        </div>
      </div>

      {error && (
        <div className="animate-slide-up" role="alert">
          <div className="card p-4 border-red-200 bg-red-50">
            <div className="flex items-start gap-3">
              <ErrorIcon size={20} className="text-red-500 flex-shrink-0 mt-0.5" aria-hidden={true} />
              <div className="flex-1">
                <p className="text-body-md font-medium text-red-800">Unable to process file</p>
                <p className="text-body-sm text-red-700 mt-1">{error}</p>
                <button
                  type="button"
                  onClick={clearError}
                  className="mt-2 text-body-sm font-medium text-red-600 hover:text-red-700 underline"
                >
                  Try another file
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
