import { Module } from '@nestjs/common';
import { DrizzleRepository } from '.';
import { DatabaseService } from './db.service';

@Module({
  providers: [
    {
      provide: 'DATABASE',
      useFactory: (database: DrizzleRepository) => {
        return database;
      },
      inject: [DatabaseService],
    },
  ],
  exports: [DatabaseService],
})
export class DatabaseModule { }
