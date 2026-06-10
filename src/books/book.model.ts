import { Model, $t, ArkTypeSchemaConfig } from 'peta-orm'
import type { ColumnShape } from 'peta-orm'

const t = $t({ schema: new ArkTypeSchemaConfig() })

export class Book extends Model {
  static override table = 'books'

  static override columns = {
    id: t.integer().primaryKey(),
    title: t.string(255),
    isbn: t.string().nullable(),
    publishedYear: t.integer().nullable(),
    authorId: t.integer(),
    createdAt: t.string(),
    updatedAt: t.string(),
  } satisfies ColumnShape
}
