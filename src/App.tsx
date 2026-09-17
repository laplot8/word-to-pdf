/**
 * Main App component
 */

import { useState, useCallback } from 'react'
import { FileUpload } from './components/FileUpload'
import { ConversionProgress } from './components/ConversionProgress'
import { ResultActions } from './components/ResultActions'
import { PDFPreview } from './components/PDFPreview'
import { useConversion } from './hooks/useConversion'
import { ShieldIcon, InfoIcon } from './components/ui/Icons'

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const {
    status,
    progress,
    pdfUrl,
    convert,
    reset,
    downloadPdf,
  } = useConversion()

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file)
    // Reset conversion state when new file selected
    if (status !== 'idle') {
      reset()
    }
  }, [status, reset])

  const handleConvert = useCallback(() => {
    if (selectedFile) {
      convert(selectedFile)
    }
  }, [selectedFile, convert])

  const handleConvertAnother = useCallback(() => {
    setSelectedFile(null)
    reset()
    setShowPreview(false)
  }, [reset])

  const handleDownload = useCallback(async () => {
    await downloadPdf()
  }, [downloadPdf])

  const handlePreview = useCallback(() => {
    setShowPreview(true)
  }, [])

  const handleClosePreview = useCallback(() => {
    setShowPreview(false)
  }, [])

  const isConverting = status === 'converting'
  const isSuccess = status === 'success'

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-surface-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" aria-hidden={true}>
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <div>
                <h1 className="text-heading-lg font-bold text-surface-900">Word to PDF</h1>
                <p className="text-caption text-surface-500">Local document converter</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-100 text-body-sm font-medium text-surface-700">
                <ShieldIcon size={14} className="text-accent-600" aria-hidden={true} />
                Private & Local
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-2xl">
          <div className="card overflow-hidden animate-fade-in">
            {/* Hero Section */}
            <div className="p-6 sm:p-8 text-center border-b border-surface-200 bg-surface-50/50">
              <h2 className="text-display-sm font-bold text-surface-900 tracking-tight">
                Convert Word documents to PDF securely in your browser.
              </h2>
              <p className="text-body-lg text-surface-600 mt-3 max-w-md mx-auto">
                No uploads. No servers. Your document never leaves your device.
              </p>
            </div>

            {/* Upload / File Selected */}
            <div className="p-6 sm:p-8">
              <FileUpload
                onFileSelect={handleFileSelect}
                disabled={isConverting}
              />

              {/* Convert Button */}
              {selectedFile && status === 'idle' && (
                <div className="mt-6 animate-slide-up">
                  <button
                    type="button"
                    onClick={handleConvert}
                    className="btn-primary w-full py-3.5 text-body-lg"
                    aria-busy={false}
                  >
                    <span className="flex items-center justify-center gap-2">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                      </svg>
                      Convert to PDF
                    </span>
                  </button>
                  <p className="text-caption text-surface-500 text-center mt-3">
                    Conversion happens locally in your browser
                  </p>
                </div>
              )}

              {/* Progress */}
              <ConversionProgress progress={progress} status={status} />

              {/* Success Actions */}
              {isSuccess && pdfUrl && (
                <ResultActions
                  onDownload={handleDownload}
                  onConvertAnother={handleConvertAnother}
                  onPreview={handlePreview}
                  showPreview={true}
                />
              )}

              {/* Error State */}
              {status === 'error' && (
                <div className="animate-slide-up mt-6" role="alert">
                  <button
                    type="button"
                    onClick={handleConvertAnother}
                    className="btn-secondary w-full"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={true}>
                      <polyline points="1 4 1 10 7 10" />
                      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                    </svg>
                    Try Another File
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Privacy Notice */}
          <footer className="mt-6 text-center">
            <p className="text-body-sm text-surface-500 flex items-center justify-center gap-2">
              <InfoIcon size={16} className="text-surface-400" aria-hidden={true} />
              <span className="font-medium text-surface-700">100% browser-based.</span>
              Your files are never uploaded to our servers.
            </p>
            <p className="text-caption text-surface-400 mt-2">
              Powered by {' '}
              <a href="https://github.com/mwilliamson/mammoth.js" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary-600">
                mammoth.js
              </a>
              {' '} & {' '}
              <a href="https://github.com/eKoopmans/html2pdf.js" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary-600">
                html2pdf.js
              </a>
            </p>
          </footer>
        </div>
      </main>

      {/* PDF Preview Modal */}
      {showPreview && pdfUrl && (
        <PDFPreview
          pdfUrl={pdfUrl}
          fileName={selectedFile?.name || 'document.pdf'}
          onClose={handleClosePreview}
          onDownload={handleDownload}
        />
      )}
    </div>
  )
}

export default App
