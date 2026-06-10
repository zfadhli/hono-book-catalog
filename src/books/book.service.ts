import { Book } from './book.model'
import { NotFoundError } from '../lib/errors'
import type { CreateBookInput, UpdateBookInput } from '../common/types'
import type { PageParams } from '../common/pagination'

// ── Composable (function-based Composition API) ──────────

export function useBookService() {
  const findAll = async (params: PageParams) => {
    const result = await Book.query().orderBy('createdAt', 'desc').paginate(params.page, params.pageSize)
    return {
      books: result.data.all(),
      total: result.total,
      page: result.currentPage,
      pageSize: result.perPage,
      totalPages: result.lastPage,
    }
  }

  const findById = async (id: number) => {
    const book = await Book.find(id)
    if (!book) throw new NotFoundError('Book', String(id))
    return book
  }

  const create = async (input: CreateBookInput) => {
    const now = new Date().toISOString()
    const book = await Book.insert({
      title: input.title,
      isbn: input.isbn ?? null,
      publishedYear: input.publishedYear ?? null,
      authorId: input.authorId,
      createdAt: now,
      updatedAt: now,
    })
    return book
  }

  const update = async (id: number, input: UpdateBookInput) => {
    const existing = await Book.find(id)
    if (!existing) throw new NotFoundError('Book', String(id))
    const book = await Book.update(id, {
      ...input,
      updatedAt: new Date().toISOString(),
    })
    return book
  }

  const remove = async (id: number) => {
    const existing = await Book.find(id)
    if (!existing) throw new NotFoundError('Book', String(id))
    await Book.delete(id)
  }

  return { findAll, findById, create, update, remove }
}
