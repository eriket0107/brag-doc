import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as entity from './entities/achieviment.entity';
import { eq } from 'drizzle-orm';

@Injectable()
export class AchievementsRepository {
  constructor(
    @Inject('DATABASE')
    private readonly db: NodePgDatabase<typeof entity>,
  ) { }

  async findBySlug(slug: string) {
    const [achievement] = await this.db
      .select()
      .from(entity.achievementsTable)
      .where(eq(entity.achievementsTable.slug, slug));

    return achievement;
  }
}
