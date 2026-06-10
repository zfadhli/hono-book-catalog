import { hashPassword, verifyPassword } from 'peta-auth'
import { User } from './user.model'
import { ConflictError, AuthError } from '../lib/errors'
import type { LoginInput, RegisterInput } from '../common/types'

// ── Composable (function-based Composition API) ──────────

export function useAuthService() {
  const register = async (input: RegisterInput) => {
    const existing = await User.query().where('username', '=', input.username).first()
    if (existing) throw new ConflictError('Username already taken')

    const passwordHash = await hashPassword(input.password)
    const now = new Date().toISOString()
    const user = await User.insert({
      username: input.username,
      passwordHash,
      createdAt: now,
    })
    return user
  }

  const login = async (input: LoginInput) => {
    const user = await User.query().where('username', '=', input.username).first()
    if (!user) throw new AuthError('Invalid username or password')

    const valid = await verifyPassword(user.get('passwordHash') as string, input.password)
    if (!valid) throw new AuthError('Invalid username or password')

    return user
  }

  const findById = async (id: number) => {
    const user = await User.find(id)
    if (!user) throw new AuthError('User not found')
    return user
  }

  return { register, login, findById }
}
