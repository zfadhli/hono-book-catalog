import { Model, $t, ArkTypeSchemaConfig } from 'peta-orm'
import type { ColumnShape } from 'peta-orm'

const t = $t({ schema: new ArkTypeSchemaConfig() })

export class User extends Model {
  static override table = 'users'

  static override columns = {
    id: t.integer().primaryKey(),
    username: t.string(255).unique(),
    passwordHash: t.string(),
    createdAt: t.string(),
  } satisfies ColumnShape

  // Hide passwordHash from serialization
  static override $hidden = ['passwordHash']
}
