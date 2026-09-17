/**
 * Custom hook for DOCX to PDF conversion
 */

import { useState, useCallback, useRef } from 'react'
import { convertDocxToPdf, ConversionProgress, ConversionResult } from '../utils/conversion'

export interface ConversionState {
  status: 'idle' | 'converting' | 'success' | 'error'
  progress: ConversionProgress | null
  result: ConversionResult | null
  pdfUrl: string | null
}

export function useConversion() {
  const [state, setState] = useState<ConversionState>({
    status: 'idle',
    progress: null,
    result: null,
    pdfUrl: null,
  })

  const abortControllerRef = useRef<AbortController | null>(null)

  const convert = useCallback(async (file: File) => {
    // Reset state
    setState({
      status: 'converting',
      progress: { stage: 'reading', progress: 0, message: 'Starting...' },
      result: null,
      pdfUrl: null,
    })

    abortControllerRef.current = new AbortController()

    try {
      const result = await convertDocxToPdf(file, (progress) => {
        // Check for abort
        if (abortControllerRef.current?.signal.aborted) {
          throw new Error('Conversion cancelled')
        }
        setState(prev => ({
          ...prev,
          progress,
        }))
      })

      if (abortControllerRef.current?.signal.aborted) {
        return
      }

      if (result.success && result.pdfBlob) {
        const pdfUrl = URL.createObjectURL(result.pdfBlob)
        setState({
          status: 'success',
          progress: { stage: 'complete', progress: 100, message: 'Conversion complete!' },
          result,
          pdfUrl,
        })
      } else {
        setState({
          status: 'error',
          progress: { stage: 'error', progress: 0, message: result.error || 'Conversion failed' },
          result,
          pdfUrl: null,
        })
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return
      }
      setState({
        status: 'error',
        progress: {
          stage: 'error',
          progress: 0,
          message: error instanceof Error ? error.message : 'Conversion failed',
        },
        result: { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
        pdfUrl: null,
      })
    }
  }, [])

  const cancel = useCallback(() => {
    abortControllerRef.current?.abort()
    if (state.pdfUrl) {
      URL.revokeObjectURL(state.pdfUrl)
    }
    setState({
      status: 'idle',
      progress: null,
      result: null,
      pdfUrl: null,
    })
  }, [state.pdfUrl])

  const reset = useCallback(() => {
    if (state.pdfUrl) {
      URL.revokeObjectURL(state.pdfUrl)
    }
    setState({
      status: 'idle',
      progress: null,
      result: null,
      pdfUrl: null,
    })
  }, [state.pdfUrl])

  const downloadPdf = useCallback(() => {
    if (state.pdfUrl && state.result?.pdfBlob) {
      const a = document.createElement('a')
      a.href = state.pdfUrl
      a.download = `converted-${Date.now()}.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }
  }, [state.pdfUrl, state.result])

  return {
    ...state,
    convert,
    cancel,
    reset,
    downloadPdf,
  }
}