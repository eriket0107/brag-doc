import { Module } from '@nestjs/common';
import { ChatAiService } from './chat-ai.service';
import { ChatAiController } from './chat-ai.controller';
import { IngestionModule } from '@/ingestion/ingestion.module';
import { AchievimentsModule } from '@/achieviments/achieviments.module';

@Module({
  imports: [IngestionModule, AchievimentsModule],
  controllers: [ChatAiController],
  providers: [ChatAiService],
  exports: [ChatAiService],
})
export class ChatAiModule { }
