/**
 * Custom hook for file handling
 */

import { useState, useCallback, useRef } from 'react'
import { validateFile, formatFileSize, revokeObjectUrl } from '../utils/fileValidation'

export interface FileState {
  file: File | null
  fileName: string
  fileSize: string
  previewUrl: string | null
  error: string | null
}

export function useFileUpload() {
  const [state, setState] = useState<FileState>({
    file: null,
    fileName: '',
    fileSize: '',
    previewUrl: null,
    error: null,
  })

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = useCallback((file: File) => {
    const validation = validateFile(file)
    if (!validation.valid) {
      setState(prev => ({
        ...prev,
        error: validation.error ?? null,
        file: null,
        fileName: '',
        fileSize: '',
        previewUrl: null,
      }))
      return
    }

    // Create preview URL
    const previewUrl = URL.createObjectURL(file)

    setState({
      file,
      fileName: file.name,
      fileSize: formatFileSize(file.size),
      previewUrl,
      error: null,
    })
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      handleFileSelect(droppedFile)
    }
  }, [handleFileSelect])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    e.dataTransfer.dropEffect = 'copy'
  }, [])

  const openFileDialog = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
    // Reset input value to allow selecting the same file again
    if (e.target) {
      e.target.value = ''
    }
  }, [handleFileSelect])

  const clearFile = useCallback(() => {
    if (state.previewUrl) {
      revokeObjectUrl(state.previewUrl)
    }
    setState({
      file: null,
      fileName: '',
      fileSize: '',
      previewUrl: null,
      error: null,
    })
  }, [state.previewUrl])

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }))
  }, [])

  return {
    ...state,
    fileInputRef,
    handleFileSelect,
    handleDrop,
    handleDragOver,
    openFileDialog,
    handleInputChange,
    clearFile,
    clearError,
  }
}