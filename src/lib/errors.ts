import type { Context } from 'hono'

// ── Error types ───────────────────────────────────────────

export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public code: string,
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export class NotFoundError extends AppError {
  constructor(entity: string, id: string) {
    super(`${entity} with id '${id}' not found`, 404, 'NOT_FOUND')
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400, 'VALIDATION_ERROR')
  }
}

export class AuthError extends AppError {
  constructor(message = 'Unauthorized') {
    super(message, 401, 'UNAUTHORIZED')
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409, 'CONFLICT')
  }
}

// ── Global error handler for Hono ─────────────────────────

export function errorHandler() {
  return (err: Error, c: Context) => {
    if (err instanceof AppError) {
      return c.json({ error: err.code, message: err.message }, err.statusCode as 400 | 401 | 404 | 409 | 500)
    }
    console.error('Unhandled error:', err)
    return c.json({ error: 'INTERNAL_ERROR', message: 'Internal server error' }, 500)
  }
}
