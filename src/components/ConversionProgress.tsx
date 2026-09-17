/**
 * Conversion progress component
 */

import { ConversionProgress as ConversionProgressType } from '../utils/conversion'
import { LoadingIcon, SuccessIcon, ErrorIcon, InfoIcon } from './ui/Icons'

interface ConversionProgressProps {
  progress: ConversionProgressType | null
  status: 'idle' | 'converting' | 'success' | 'error'
}

const STAGE_MESSAGES: Record<string, string> = {
  reading: 'Reading document...',
  parsing: 'Parsing document structure...',
  rendering: 'Preparing layout...',
  generating: 'Generating PDF...',
  complete: 'Conversion complete!',
  error: 'Conversion failed',
}

const STAGE_LABELS: Record<string, string> = {
  reading: 'Reading',
  parsing: 'Parsing',
  rendering: 'Rendering',
  generating: 'Generating',
  complete: 'Complete',
  error: 'Error',
}

export function ConversionProgress({ progress, status }: ConversionProgressProps) {
  if (status === 'idle' || !progress) {
    return null
  }

  const isComplete = status === 'success'
  const isError = status === 'error'
  const isProcessing = status === 'converting'

  return (
    <div className="animate-slide-up" role="status" aria-live="polite" aria-busy={isProcessing}>
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center">
            {isComplete && (
              <div className="w-12 h-12 rounded-xl bg-accent-50 flex items-center justify-center">
                <SuccessIcon size={24} className="text-accent-600" aria-hidden={true} />
              </div>
            )}
            {isError && (
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
                <ErrorIcon size={24} className="text-red-600" aria-hidden={true} />
              </div>
            )}
            {isProcessing && (
              <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
                <LoadingIcon size={24} className="text-primary-600" aria-hidden={true} />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <p className="text-heading-sm font-semibold text-surface-900 truncate">
                {isComplete ? 'Conversion Successful' : isError ? 'Conversion Failed' : 'Converting Document'}
              </p>
              {progress.progress > 0 && progress.progress < 100 && (
                <span className="text-body-sm font-mono text-surface-500 flex-shrink-0">
                  {Math.round(progress.progress)}%
                </span>
              )}
            </div>

            <p className="text-body-md text-surface-600 mt-1">
              {progress.message || STAGE_MESSAGES[progress.stage] || 'Processing...'}
            </p>

            {isProcessing && (
              <div className="mt-3 h-2 bg-surface-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progress.progress} aria-valuemin={0} aria-valuemax={100}>
                <div
                  className="h-full bg-accent-600 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progress.progress}%` }}
                />
              </div>
            )}

            {isProcessing && (
              <div className="mt-2 flex items-center gap-4 text-body-sm text-surface-500">
                <span className="flex items-center gap-1.5">
                  <InfoIcon size={14} aria-hidden={true} />
                  Stage: <span className="font-mono font-medium text-surface-700">{STAGE_LABELS[progress.stage]}</span>
                </span>
              </div>
            )}

            {isError && (
              <p className="mt-2 text-body-sm text-red-600" role="alert">
                Please try again with a different file or check if the document is corrupted.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
