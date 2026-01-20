import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as entity from './entities/achieviment.entity';
import { and, desc, eq, sql, } from 'drizzle-orm';
import { CreateAchievimentDto } from './dto/create-achieviment.dto';
import { IngestionService } from '@/ingestion/ingestion.service';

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

  async create(data: CreateAchievimentDto) {
    const [achievement] = await this.db
      .insert(entity.achievementsTable)
      .values({
        filePath: data.filePath,
        slug: data.slug,
        content: data.content,
        metadata: data.metadata,
        userId: data.userId,
        embedding: data.embedding,
        updatedAt: new Date(),
        createdAt: new Date(),
      })
      .returning();

    return achievement;
  }

  async findRelevantNotes(userQuery: number[], userId: string) {

    const similarity = sql`1 - (${entity.achievementsTable.embedding} <=> ${JSON.stringify(userQuery)}::vector)`;

    return await this.db
      .select({
        content: entity.achievementsTable.content,
        similarity: similarity,
      })
      .from(entity.achievementsTable)
      .where(
        and(
          eq(entity.achievementsTable.userId, userId),
          sql`${similarity} > 0.5`,
        ),
      )
      .orderBy((t) => desc(t.similarity))
      .limit(3);

  }
}
