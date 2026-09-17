/**
 * Custom 404 Page Component
 */

import { useEffect } from 'react'
import { HomeIcon, SearchIcon, ArrowLeftIcon } from './components/ui/Icons'

export function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found - Word to PDF Converter'
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-50 px-4">
      <div className="max-w-md w-full text-center animate-fade-in">
        <div className="w-24 h-24 mx-auto mb-8 rounded-2xl bg-primary-100 flex items-center justify-center">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#486581" strokeWidth="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h1 className="text-display-md font-bold text-surface-900 mb-3">404</h1>
        <h2 className="text-heading-lg font-semibold text-surface-700 mb-4">Page Not Found</h2>
        <p className="text-body-lg text-surface-600 mb-8">
          Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
        </p>

        <div className="space-y-3">
          <a
            href="/"
            className="btn-primary w-full py-3"
          >
            <HomeIcon size={20} aria-hidden="true" />
            Go to Converter
          </a>
          <button
            onClick={() => window.history.back()}
            className="btn-secondary w-full py-3"
            aria-label="Go back"
          >
            <ArrowLeftIcon size={20} aria-hidden="true" />
            Go Back
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-surface-200">
          <p className="text-body-sm text-surface-500">
            <SearchIcon size={16} className="inline-block mr-1" aria-hidden="true" />
            Try searching for what you need or{' '}
            <a href="/" className="text-primary-600 hover:underline font-medium">
              return home
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}