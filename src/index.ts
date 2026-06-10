import { config } from './config'
import { getDb, createTables, closeDb } from './lib/db'
import { createApp } from './app'

// Bootstrap
getDb()
createTables()
const app = createApp()

// Start server
const server = Bun.serve({
  port: config.port,
  fetch: app.fetch,
})

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down...')
  closeDb()
  server.stop()
  process.exit(0)
})

console.log(`📚 Book catalog API running on http://localhost:${config.port}`)
