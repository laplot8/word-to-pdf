/**
 * Global error handling utilities
 * Sets up listeners for unhandled errors and promise rejections
 */

type ErrorHandler = (error: Error, context?: string) => void

let customHandler: ErrorHandler | null = null

/**
 * Set a custom error handler (e.g., for sending to Sentry, LogRocket, etc.)
 */
export function setGlobalErrorHandler(handler: ErrorHandler): void {
  customHandler = handler
}

/**
 * Initialize global error handlers
 * Call this once at app startup
 */
export function initGlobalErrorHandlers(): void {
  if (typeof window === 'undefined') return

  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    const error = event.reason instanceof Error
      ? event.reason
      : new Error(String(event.reason))

    console.error('Unhandled Promise Rejection:', error)
    customHandler?.(error, 'unhandledrejection')

    // Prevent default browser behavior (logging to console)
    event.preventDefault()
  })

  // Handle uncaught errors
  window.addEventListener('error', (event) => {
    const error = event.error instanceof Error
      ? event.error
      : new Error(event.message)

    console.error('Uncaught Error:', error)
    customHandler?.(error, 'uncaught')

    // Don't prevent default - let browser handle it
  })

  // Handle resource loading errors (images, scripts, etc.)
  window.addEventListener('error', (event) => {
    if (event.target !== window) {
      const target = event.target as HTMLElement
      const error = new Error(`Failed to load resource: ${target.tagName} - ${(target as HTMLImageElement).src || (target as HTMLScriptElement).src}`)
      console.error('Resource Load Error:', error)
      customHandler?.(error, 'resource')
    }
  }, true) // Use capture phase for resource errors
}

/**
 * Safely execute a function with error handling
 */
export function safeExecute<T>(
  fn: () => T,
  fallback: T,
  context?: string
): T {
  try {
    return fn()
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error))
    console.error(`Error in ${context || 'safeExecute'}:`, err)
    customHandler?.(err, context)
    return fallback
  }
}

/**
 * Safely execute an async function with error handling
 */
export async function safeExecuteAsync<T>(
  fn: () => Promise<T>,
  fallback: T,
  context?: string
): Promise<T> {
  try {
    return await fn()
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error))
    console.error(`Async error in ${context || 'safeExecuteAsync'}:`, err)
    customHandler?.(err, context)
    return fallback
  }
}

/**
 * Create an error with additional context
 */
export function createError(message: string, context?: Record<string, unknown>): Error {
  const error = new Error(message)
  if (context) {
    // Attach context as a property for debugging
    ;(error as any).context = context
  }
  return error
}

/**
 * Check if an error is a network error
 */
export function isNetworkError(error: unknown): boolean {
  if (error instanceof TypeError && error.message.includes('NetworkError')) {
    return true
  }
  if (error instanceof Error && error.message.includes('fetch')) {
    return true
  }
  return false
}

/**
 * Check if an error is a memory/quota error
 */
export function isMemoryError(error: unknown): boolean {
  if (error instanceof Error) {
    const message = error.message.toLowerCase()
    return message.includes('out of memory') ||
           message.includes('quota') ||
           message.includes('memory limit')
  }
  return false
}