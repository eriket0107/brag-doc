import { uuid } from 'drizzle-orm/pg-core';
import {
  pgTable,
  text,
  uniqueIndex,
  timestamp,
} from 'drizzle-orm/pg-core';

const timestamps = {
  updated_at: timestamp(),
  created_at: timestamp().defaultNow().notNull(),
};

export const usersTable = pgTable(
  'users',
  {
    id: uuid('id').primaryKey().notNull().defaultRandom(),
    me: text('name'),
    email: text('email'),
    ...timestamps,
  },
  (table) => [uniqueIndex('email_idx').on(table.email)],
);

export type User = typeof usersTable.$inferSelect;
