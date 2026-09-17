/**
 * Global Error Boundary Component
 * Catches React component errors and displays a user-friendly fallback
 */

import React, { Component, ErrorInfo, ReactNode } from 'react'
import { WarningIcon, RetryIcon, HomeIcon, InfoIcon } from './components/ui/Icons'

interface Props {
  children: ReactNode
  fallback?: React.ComponentType<{ error: Error; resetError: () => void }>
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log error to console (in production, send to error reporting service)
    console.error('ErrorBoundary caught an error:', error, errorInfo)

    // In a real app, you might send this to Sentry, LogRocket, etc.
    // Example: Sentry.captureException(error, { extra: errorInfo })
  }

  private resetError = (): void => {
    this.setState({ hasError: false, error: null })
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback
        return <FallbackComponent error={this.state.error!} resetError={this.resetError} />
      }

      return <DefaultErrorFallback error={this.state.error!} onReset={this.resetError} />
    }

    return this.props.children
  }
}

interface DefaultErrorFallbackProps {
  error: Error
  onReset: () => void
}

function DefaultErrorFallback({ error, onReset }: DefaultErrorFallbackProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-50 px-4">
      <div className="max-w-md w-full text-center animate-fade-in">
        <div className="w-24 h-24 mx-auto mb-8 rounded-2xl bg-red-50 flex items-center justify-center">
          <WarningIcon size={48} className="text-red-500" aria-hidden="true" />
        </div>

        <h1 className="text-heading-lg font-bold text-surface-900 mb-3">Something went wrong</h1>
        <p className="text-body-md text-surface-600 mb-6">
          We encountered an unexpected error. Your document and data are safe — this is just a display issue.
        </p>

        <details className="mb-6 text-left">
          <summary className="text-body-sm font-medium text-surface-500 cursor-pointer select-none">
            Technical details
          </summary>
          <pre className="mt-3 p-4 bg-surface-900 text-surface-100 text-xs rounded-xl overflow-auto max-h-48">
            {error.name}: {error.message}
            {error.stack && `\n\n${error.stack}`}
          </pre>
        </details>

        <div className="space-y-3">
          <button
            onClick={onReset}
            className="btn-primary w-full py-3"
          >
            <RetryIcon size={20} aria-hidden="true" />
            Try Again
          </button>
          <a
            href="/"
            className="btn-secondary w-full py-3 block"
          >
            <HomeIcon size={20} aria-hidden="true" />
            Go to Converter
          </a>
        </div>

        <div className="mt-8 pt-8 border-t border-surface-200">
          <p className="text-body-sm text-surface-500 flex items-center justify-center gap-1.5">
            <InfoIcon size={16} aria-hidden="true" />
            If this persists, please refresh the page or try a different file.
          </p>
        </div>
      </div>
    </div>
  )
}

/**
 * Hook for programmatically triggering error boundary
 */
export function useErrorHandler() {
  const [, forceUpdate] = React.useReducer(x => x + 1, 0)

  const throwError = React.useCallback((error: Error) => {
    throw error
  }, [])

  const captureError = React.useCallback((error: Error) => {
    console.error('Captured error:', error)
    // In production, send to error reporting service
  }, [])

  return { throwError, captureError }
}