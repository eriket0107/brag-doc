import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AchievimentsModule } from './achieviments/achieviments.module';
import { UsersModule } from './users/users.module';
import { LoggerModule } from './utils/logger/logger.module';
import { DatabaseModule } from './db/db.module';

@Module({
  imports: [AchievimentsModule, UsersModule, LoggerModule, DatabaseModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
