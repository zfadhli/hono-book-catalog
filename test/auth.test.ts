import { describe, it, expect, beforeAll, afterAll } from 'bun:test'
import { getTestDb, resetDb } from './setup'
import { useAuthService } from '../src/auth/auth.service'

describe('AuthService', () => {
  beforeAll(async () => {
    getTestDb()
    await resetDb()
  })

  afterAll(async () => {
    await resetDb()
  })

  it('registers a new user', async () => {
    const auth = useAuthService()
    const user = await auth.register({
      username: 'testuser',
      password: 'password123',
    })
    expect(user.get('username')).toBe('testuser')
    expect(user.get('id')).toBeDefined()
    // passwordHash should not be exposed via toJSON
    const json = user.toJSON()
    expect(json).not.toHaveProperty('passwordHash')
  })

  it('rejects duplicate username', async () => {
    const auth = useAuthService()
    expect(
      auth.register({ username: 'testuser', password: 'anotherpass' }),
    ).rejects.toThrow('already taken')
  })

  it('logs in with correct credentials', async () => {
    const auth = useAuthService()
    const user = await auth.login({
      username: 'testuser',
      password: 'password123',
    })
    expect(user.get('username')).toBe('testuser')
  })

  it('rejects wrong password', async () => {
    const auth = useAuthService()
    expect(
      auth.login({ username: 'testuser', password: 'wrongpass' }),
    ).rejects.toThrow('Invalid')
  })

  it('rejects unknown user', async () => {
    const auth = useAuthService()
    expect(
      auth.login({ username: 'nobody', password: 'anything' }),
    ).rejects.toThrow('Invalid')
  })
})
