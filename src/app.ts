import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { errorHandler } from './lib/errors'
import { sessionMiddleware } from './lib/auth'
import { createBookRoutes } from './books/book.routes'
import { createAuthorRoutes } from './authors/author.routes'
import { createAuthRoutes } from './auth/auth.routes'

// ── App factory (composable) ──────────────────────────────

export function createApp() {
  const app = new Hono()

  // Global middleware
  app.use('*', cors())
  app.use('*', logger())
  app.use('*', sessionMiddleware)
  app.onError(errorHandler())

  // Health check
  app.get('/api/health', (c) => c.json({ status: 'ok' }))

  // Mount route groups
  app.route('/api/books', createBookRoutes())
  app.route('/api/authors', createAuthorRoutes())
  app.route('/api/auth', createAuthRoutes())

  return app
}
