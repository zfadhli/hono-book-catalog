import { session } from 'peta-auth/hono'
import type { Context, Next } from 'hono'
import { config } from '../config'
import { AuthError } from './errors'

// ── Session middleware factory ────────────────────────────

export const sessionMiddleware = session<{ userId: string }>({
  password: config.session.password,
  cookieName: config.session.cookieName,
  ttl: config.session.ttl,
})

// ── Auth guard ────────────────────────────────────────────

/** Require a valid session — returns 401 if missing. */
export function requireAuth() {
  return async (c: Context, next: Next) => {
    const userId = c.var.session?.userId
    if (!userId) {
      throw new AuthError()
    }
    await next()
  }
}

// ── Helpers ──────────────────────────────────────────────

export function getUserId(c: Context): string | undefined {
  return c.var.session?.userId
}
