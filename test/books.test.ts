import { describe, it, expect, beforeAll, afterAll } from 'bun:test'
import { getTestDb, resetDb } from './setup'
import { useBookService } from '../src/books/book.service'
import { useAuthorService } from '../src/authors/author.service'
import { parsePagination } from '../src/common/pagination'

describe('BookService', () => {
  let authorId: number

  beforeAll(async () => {
    getTestDb()
    await resetDb()

    // Create a test author first
    const authors = useAuthorService()
    const author = await authors.create({ name: 'J.R.R. Tolkien' })
    authorId = author.get('id') as number
  })

  afterAll(async () => {
    await resetDb()
  })

  it('creates a book', async () => {
    const books = useBookService()
    const book = await books.create({
      title: 'The Hobbit',
      authorId,
      publishedYear: 1937,
    })
    expect(book.get('title')).toBe('The Hobbit')
    expect(book.get('authorId')).toBe(authorId)
    expect(book.get('id')).toBeGreaterThan(0)
  })

  it('finds a book by id', async () => {
    const books = useBookService()
    const created = await books.create({
      title: 'The Fellowship of the Ring',
      authorId,
    })
    const found = await books.findById(created.get('id') as number)
    expect(found.get('title')).toBe('The Fellowship of the Ring')
  })

  it('throws when book not found', async () => {
    const books = useBookService()
    expect(books.findById(99999)).rejects.toThrow('not found')
  })

  it('lists books with pagination', async () => {
    const books = useBookService()
    await books.create({ title: 'Book 1', authorId })
    await books.create({ title: 'Book 2', authorId })
    await books.create({ title: 'Book 3', authorId })

    const params = parsePagination({ page: '1', pageSize: '2' })
    const result = await books.findAll(params)
    expect(result.books.length).toBeLessThanOrEqual(2)
    expect(result.total).toBeGreaterThanOrEqual(3)
  })

  it('updates a book', async () => {
    const books = useBookService()
    const created = await books.create({
      title: 'Original Title',
      authorId,
    })
    const updated = await books.update(created.get('id') as number, {
      title: 'Updated Title',
    })
    expect(updated.get('title')).toBe('Updated Title')
  })

  it('deletes a book', async () => {
    const books = useBookService()
    const created = await books.create({
      title: 'To Be Deleted',
      authorId,
    })
    const id = created.get('id') as number
    await books.remove(id)
    expect(books.findById(id)).rejects.toThrow('not found')
  })
})
