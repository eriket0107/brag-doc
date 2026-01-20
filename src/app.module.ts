import { Module } from '@nestjs/common';
import { AchievimentsModule } from './achieviments/achieviments.module';
import { UsersModule } from './users/users.module';
import { LoggerModule } from './utils/logger/logger.module';
import { DatabaseModule } from './db/db.module';
import { IngestionModule } from './ingestion/ingestion.module';
import { ChatAiModule } from './chat-ai/chat-ai.module';

@Module({
  imports: [
    AchievimentsModule, UsersModule, LoggerModule, DatabaseModule, IngestionModule, ChatAiModule
  ],
})
export class AppModule { }
