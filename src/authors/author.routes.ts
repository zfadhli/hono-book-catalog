import { Hono } from 'hono'
import { useAuthorService } from './author.service'
import { requireAuth } from '../lib/auth'
import { parsePagination } from '../common/pagination'
import { getParamAsNumber } from '../common/param'
import type { CreateAuthorInput, UpdateAuthorInput } from '../common/types'

export function createAuthorRoutes() {
  const router = new Hono()
  const authors = useAuthorService()

  router.get('/', async (c) => {
    const params = parsePagination(c.req.query() as Record<string, string | undefined>)
    const result = await authors.findAll(params)
    return c.json({
      data: result.authors.map((a) => a.toJSON()),
      total: result.total,
      page: result.page,
      pageSize: result.pageSize,
      totalPages: result.totalPages,
    })
  })

  router.get('/:id', async (c) => {
    const id = getParamAsNumber(c, 'id')
    const author = await authors.findById(id)
    return c.json({ data: author.toJSON() })
  })

  router.post('/', requireAuth(), async (c) => {
    const body = await c.req.json<CreateAuthorInput>()
    const author = await authors.create(body)
    return c.json({ data: author.toJSON() }, 201)
  })

  router.put('/:id', requireAuth(), async (c) => {
    const id = getParamAsNumber(c, 'id')
    const body = await c.req.json<UpdateAuthorInput>()
    const author = await authors.update(id, body)
    return c.json({ data: author.toJSON() })
  })

  router.delete('/:id', requireAuth(), async (c) => {
    const id = getParamAsNumber(c, 'id')
    await authors.remove(id)
    return c.body(null, 204)
  })

  return router
}
