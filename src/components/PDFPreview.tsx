/**
 * PDF Preview component using iframe
 */

import { useRef, useEffect, useState } from 'react'
import { CloseIcon, DownloadIcon } from './ui/Icons'

interface PDFPreviewProps {
  pdfUrl: string
  fileName: string
  onClose: () => void
  onDownload: () => void
}

export function PDFPreview({ pdfUrl, fileName, onClose, onDownload }: PDFPreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    setError(false)
    const iframe = iframeRef.current
    if (iframe) {
      iframe.onload = () => setIsLoading(false)
      iframe.onerror = () => {
        setIsLoading(false)
        setError(true)
      }
    }
  }, [pdfUrl])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-title"
      onKeyDown={handleKeyDown}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-4xl h-[90vh] max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-slide-up">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-surface-200 bg-surface-50 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#dc2626" />
                <polyline points="14 2 14 8 20 8" stroke="#dc2626" />
                <line x1="16" y1="13" x2="8" y2="13" stroke="#dc2626" />
                <line x1="16" y1="17" x2="8" y2="17" stroke="#dc2626" />
                <polyline points="10 9 9 9 8 9" stroke="#dc2626" />
              </svg>
            </div>
            <div className="min-w-0">
              <h2 id="preview-title" className="text-heading-sm font-semibold text-surface-900 truncate">
                {fileName.replace(/\.docx$/i, '')}.pdf
              </h2>
              <p className="text-body-sm text-surface-500">PDF Preview</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onDownload}
              className="p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              aria-label="Download PDF"
            >
              <DownloadIcon size={20} aria-hidden={true} />
            </button>
            <button
              type="button"
              onClick={() => iframeRef.current?.contentWindow?.print()}
              className="p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              aria-label="Print PDF"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              aria-label="Close preview"
            >
              <CloseIcon size={20} aria-hidden={true} />
            </button>
          </div>
        </header>

        {/* PDF Content */}
        <div className="flex-1 overflow-hidden relative">
          {isLoading && !error && (
            <div className="absolute inset-0 flex items-center justify-center bg-surface-50">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4" />
                <p className="text-body-md text-surface-600">Loading preview...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-surface-50 p-8">
              <div className="text-center max-w-md">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" aria-hidden={true}>
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h3 className="text-heading-md font-semibold text-surface-900 mb-2">Unable to load preview</h3>
                <p className="text-body-md text-surface-600 mb-4">The PDF could not be displayed in the preview. You can still download it.</p>
                <button
                  type="button"
                  onClick={onDownload}
                  className="btn-primary"
                >
                  <DownloadIcon size={20} aria-hidden={true} />
                  Download PDF
                </button>
              </div>
            </div>
          )}

          <iframe
            ref={iframeRef}
            src={pdfUrl}
            title={`PDF Preview: ${fileName}`}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin"
            style={{ display: isLoading || error ? 'none' : 'block' }}
          />
        </div>
      </div>
    </div>
  )
}
