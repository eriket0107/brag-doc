import { env } from '@/env';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/postgres-js';

@Injectable()
export class DatabaseService implements OnModuleInit {
  public db!: ReturnType<typeof drizzle>;

  onModuleInit() {
    const connectionString = env.DATABASE_URL;

    if (!connectionString) {
      throw new Error('DATABASE_URL environment variable is not set');
    }

    const client = drizzle(connectionString);
    this.db = drizzle(client);
  }
}
