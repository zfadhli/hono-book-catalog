import type { Paginated } from './types'

export interface PageParams {
  page: number
  pageSize: number
}

export function parsePagination(query: Record<string, string | undefined>): PageParams {
  const page = Math.max(1, Number(query['page']) || 1)
  const pageSize = Math.min(100, Math.max(1, Number(query['pageSize']) || 20))
  return { page, pageSize }
}

export function paginated<T>(data: T[], total: number, params: PageParams): Paginated<T> {
  return {
    data,
    total,
    page: params.page,
    pageSize: params.pageSize,
    totalPages: Math.ceil(total / params.pageSize),
  }
}

export function offset(params: PageParams): number {
  return (params.page - 1) * params.pageSize
}
