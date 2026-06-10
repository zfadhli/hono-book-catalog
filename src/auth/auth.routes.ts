import { Hono } from 'hono'
import { useAuthService } from './auth.service'
import { requireAuth, getUserId } from '../lib/auth'
import type { LoginInput, RegisterInput } from '../common/types'

export function createAuthRoutes() {
  const router = new Hono()
  const users = useAuthService()

  // POST /api/auth/register — create user + start session
  router.post('/register', async (c) => {
    const body = await c.req.json<RegisterInput>()
    const user = await users.register(body)

    c.var.session.userId = String(user.get('id'))
    await c.var.session.save()

    return c.json({ data: user.toJSON() }, 201)
  })

  // POST /api/auth/login — authenticate + start session
  router.post('/login', async (c) => {
    const body = await c.req.json<LoginInput>()
    const user = await users.login(body)

    c.var.session.userId = String(user.get('id'))
    await c.var.session.save()

    return c.json({ data: user.toJSON() })
  })

  // POST /api/auth/logout — destroy session
  router.post('/logout', requireAuth(), async (c) => {
    c.var.session.destroy()
    return c.json({ data: { message: 'Logged out' } })
  })

  // GET /api/auth/me — current user info
  router.get('/me', requireAuth(), async (c) => {
    const userId = getUserId(c)
    const user = await users.findById(Number(userId!))
    return c.json({ data: user.toJSON() })
  })

  return router
}
