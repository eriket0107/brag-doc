import { env } from '@/env';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit {
  public db!: ReturnType<typeof drizzle>;

  onModuleInit() {
    const connectionString = env.DATABASE_URL;

    if (!connectionString) {
      throw new Error('DATABASE_URL environment variable is not set');
    }

    const pool = new Pool({
      connectionString,
    });
    this.db = drizzle(pool);
  }
}
