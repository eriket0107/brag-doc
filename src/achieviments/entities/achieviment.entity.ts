import { usersTable } from '@/users/entities/user.entity';
import { timestamp } from 'drizzle-orm/pg-core';
import {
  pgTable,
  serial,
  text,
  jsonb,
  vector,
  index,
  integer,
} from 'drizzle-orm/pg-core';

export const achievementsTable = pgTable(
  'achievements',
  {
    id: serial('id').primaryKey(),
    slug: text('slug').notNull(),
    content: text('content').notNull(),
    category: text('category').notNull(),
    metadata: jsonb('metadata'),
    embedding: vector('embedding', { dimensions: 768 }),
    user_id: integer('user_id').references(() => usersTable.id, {
      onDelete: 'cascade',
    }),
    updated_at: timestamp(),
    created_at: timestamp().defaultNow().notNull(),
  },
  (table) => [
    index('embedding_idx').using(
      'hnsw',
      table.embedding.op('vector_cosine_ops'),
    ),
  ],
);

export type Achievements = typeof achievementsTable.$inferSelect;
