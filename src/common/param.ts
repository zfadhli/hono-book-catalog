import type { Context } from 'hono'
import { NotFoundError } from '../lib/errors'

/**
 * Get a required path parameter. Throws 404 if missing.
 */
export function getParam(c: Context, name: string): string {
  const value = c.req.param(name)
  if (!value) {
    throw new NotFoundError('Resource', name)
  }
  return value
}

/**
 * Get a required numeric path parameter. Throws 404 if missing or NaN.
 */
export function getParamAsNumber(c: Context, name: string): number {
  const value = getParam(c, name)
  const num = Number(value)
  if (!Number.isFinite(num)) {
    throw new NotFoundError('Resource', name)
  }
  return num
}
