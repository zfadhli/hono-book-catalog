// ── Domain types ──────────────────────────────────────────

export interface Book {
  id: number
  title: string
  isbn: string | undefined
  publishedYear: number | undefined
  authorId: number
  createdAt: string
  updatedAt: string
}

export interface Author {
  id: number
  name: string
  bio: string | undefined
  createdAt: string
  updatedAt: string
}

export interface User {
  id: number
  username: string
  createdAt: string
}

// ── API contracts ─────────────────────────────────────────

export interface Paginated<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ApiResponse<T> {
  data: T
}

export interface ApiError {
  error: string
  message: string
}

// ── Input types ───────────────────────────────────────────

export interface CreateBookInput {
  title: string
  isbn?: string
  publishedYear?: number
  authorId: number
}

export interface UpdateBookInput {
  title?: string
  isbn?: string
  publishedYear?: number
  authorId?: number
}

export interface CreateAuthorInput {
  name: string
  bio?: string
}

export interface UpdateAuthorInput {
  name?: string
  bio?: string
}

export interface LoginInput {
  username: string
  password: string
}

export interface RegisterInput {
  username: string
  password: string
}
