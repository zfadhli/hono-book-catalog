import { Hono } from 'hono'
import { useBookService } from './book.service'
import { requireAuth } from '../lib/auth'
import { parsePagination } from '../common/pagination'
import { getParamAsNumber } from '../common/param'
import type { CreateBookInput, UpdateBookInput } from '../common/types'

// ── Route factory (composable) ────────────────────────────

export function createBookRoutes() {
  const router = new Hono()
  const books = useBookService()

  // GET /api/books — list with pagination
  router.get('/', async (c) => {
    const params = parsePagination(c.req.query() as Record<string, string | undefined>)
    const result = await books.findAll(params)
    return c.json({
      data: result.books.map((b) => b.toJSON()),
      total: result.total,
      page: result.page,
      pageSize: result.pageSize,
      totalPages: result.totalPages,
    })
  })

  // GET /api/books/:id — single book
  router.get('/:id', async (c) => {
    const id = getParamAsNumber(c, 'id')
    const book = await books.findById(id)
    return c.json({ data: book.toJSON() })
  })

  // POST /api/books — create (auth required)
  router.post('/', requireAuth(), async (c) => {
    const body = await c.req.json<CreateBookInput>()
    const book = await books.create(body)
    return c.json({ data: book.toJSON() }, 201)
  })

  // PUT /api/books/:id — update (auth required)
  router.put('/:id', requireAuth(), async (c) => {
    const id = getParamAsNumber(c, 'id')
    const body = await c.req.json<UpdateBookInput>()
    const book = await books.update(id, body)
    return c.json({ data: book.toJSON() })
  })

  // DELETE /api/books/:id — delete (auth required)
  router.delete('/:id', requireAuth(), async (c) => {
    const id = getParamAsNumber(c, 'id')
    await books.remove(id)
    return c.body(null, 204)
  })

  return router
}
