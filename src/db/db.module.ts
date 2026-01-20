import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './db.service';
import { db } from './index';

@Global()
@Module({
  providers: [
    DatabaseService,
    {
      provide: 'DATABASE',
      useValue: db,
    },
  ],
  exports: [DatabaseService, 'DATABASE'],
})
export class DatabaseModule { }
