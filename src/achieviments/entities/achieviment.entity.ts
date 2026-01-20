import { usersTable } from '@/users/entities/user.entity';
import { uuid } from 'drizzle-orm/pg-core';
import { timestamp } from 'drizzle-orm/pg-core';
import {
  pgTable,
  text,
  jsonb,
  vector,
  index,
  integer,
} from 'drizzle-orm/pg-core';

export const achievementsTable = pgTable(
  'achievements',
  {
    id: uuid('id').primaryKey().defaultRandom().notNull(),
    slug: text('slug'),
    content: text('content').notNull(),
    metadata: jsonb('metadata').notNull(),
    embedding: vector('embedding', { dimensions: 768 }),
    userId: uuid('user_id').references(() => usersTable.id, {
      onDelete: 'cascade',
    }),
    filePath: text('file_path').notNull(),
    updatedAt: timestamp('updated_at'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('embedding_idx').using(
      'hnsw',
      table.embedding.op('vector_cosine_ops'),
    ),
    index('user_id_idx').on(table.userId),
    index('slug_idx').on(table.slug),
  ],
);

export type Achievement = typeof achievementsTable.$inferSelect;
