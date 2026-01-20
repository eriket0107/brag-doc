import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as entity from './entities/user.entity';
import { eq } from 'drizzle-orm';

@Injectable()
export class UsersRepository {
  constructor(
    @Inject('DATABASE')
    private readonly db: NodePgDatabase<typeof entity>,
  ) { }

  async findByEmail(email: string) {
    const [user] = await this.db
      .select()
      .from(entity.usersTable)
      .where(eq(entity.usersTable.email, email));

    return user;
  }
}
