import { Database } from 'bun:sqlite'
import { BunSqliteDialect } from 'kysely-bun-sqlite'
import { Peta } from 'peta-orm'
import { config } from '../config'
import { Book } from '../books/book.model'
import { Author } from '../authors/author.model'
import { User } from '../auth/user.model'

let peta: Peta | null = null
let database: Database | null = null

export function getDb(): Peta {
  if (!peta) {
    database = new Database(config.db.path)
    database.run('PRAGMA journal_mode = WAL')
    database.run('PRAGMA foreign_keys = ON')

    peta = new Peta({
      dialect: new BunSqliteDialect({ database }),
    })

    // Register all models
    peta.registerAll(Book, Author, User)
  }
  return peta
}

export function createTables(): void {
  if (!database) getDb()

  database!.exec(`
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

export function closeDb(): void {
  if (database) {
    database.close()
    database = null
    peta = null
  }
}
