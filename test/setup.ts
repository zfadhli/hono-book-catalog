import { Database } from 'bun:sqlite'
import { BunSqliteDialect } from 'kysely-bun-sqlite'
import { Peta } from 'peta-orm'
import { Book } from '../src/books/book.model'
import { Author } from '../src/authors/author.model'
import { User } from '../src/auth/user.model'

let peta: Peta | null = null
let database: Database | null = null

export function getTestDb(): Peta {
  if (!peta) {
    database = new Database(':memory:')
    database.run('PRAGMA journal_mode = WAL')
    database.run('PRAGMA foreign_keys = ON')

    peta = new Peta({
      dialect: new BunSqliteDialect({ database }),
    })

    peta.registerAll(Book, Author, User)

    // Create tables
    database.exec(`
      CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        isbn TEXT,
        publishedYear INTEGER,
        authorId INTEGER NOT NULL,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS authors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        bio TEXT,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        passwordHash TEXT NOT NULL,
        createdAt TEXT NOT NULL
      );
    `)
  }
  return peta
}

export async function resetDb(): Promise<void> {
  const db = getTestDb()
  // Delete all rows from all tables
  await db.kysely.deleteFrom('books').execute()
  await db.kysely.deleteFrom('authors').execute()
  await db.kysely.deleteFrom('users').execute()
}

export function closeTestDb(): void {
  if (database) {
    database.close()
    database = null
    peta = null
  }
}
