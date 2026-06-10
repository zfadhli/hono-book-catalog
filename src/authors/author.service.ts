import { Author } from './author.model'
import { NotFoundError } from '../lib/errors'
import type { CreateAuthorInput, UpdateAuthorInput } from '../common/types'
import type { PageParams } from '../common/pagination'

// ── Composable (function-based Composition API) ──────────

export function useAuthorService() {
  const findAll = async (params: PageParams) => {
    const result = await Author.query().orderBy('createdAt', 'desc').paginate(params.page, params.pageSize)
    return {
      authors: result.data.all(),
      total: result.total,
      page: result.currentPage,
      pageSize: result.perPage,
      totalPages: result.lastPage,
    }
  }

  const findById = async (id: number) => {
    const author = await Author.find(id)
    if (!author) throw new NotFoundError('Author', String(id))
    return author
  }

  const create = async (input: CreateAuthorInput) => {
    const now = new Date().toISOString()
    const author = await Author.insert({
      name: input.name,
      bio: input.bio ?? null,
      createdAt: now,
      updatedAt: now,
    })
    return author
  }

  const update = async (id: number, input: UpdateAuthorInput) => {
    const existing = await Author.find(id)
    if (!existing) throw new NotFoundError('Author', String(id))
    const author = await Author.update(id, {
      ...input,
      updatedAt: new Date().toISOString(),
    })
    return author
  }

  const remove = async (id: number) => {
    const existing = await Author.find(id)
    if (!existing) throw new NotFoundError('Author', String(id))
    await Author.delete(id)
  }

  return { findAll, findById, create, update, remove }
}
