export const config = {
  port: Number(process.env['PORT'] ?? 3000),
  db: {
    path: process.env['DB_PATH'] ?? 'data/books.db',
  },
  session: {
    password: process.env['SESSION_PASSWORD'] ?? 'change-me-in-production-32chars!!',
    cookieName: 'book-catalog-session',
    ttl: 60 * 60 * 24 * 7, // 7 days
  },
} as const
