import { Model, $t, ArkTypeSchemaConfig } from 'peta-orm'
import type { ColumnShape } from 'peta-orm'

const t = $t({ schema: new ArkTypeSchemaConfig() })

export class Author extends Model {
  static override table = 'authors'

  static override columns = {
    id: t.integer().primaryKey(),
    name: t.string(255),
    bio: t.text().nullable(),
    createdAt: t.string(),
    updatedAt: t.string(),
  } satisfies ColumnShape
}
