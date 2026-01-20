import { Module } from '@nestjs/common';
import { AchievimentsService } from './achieviments.service';
import { AchievimentsController } from './achieviments.controller';
import { AchievementsRepository } from './achieviments.repository';
import { IngestionModule } from '@/ingestion/ingestion.module';

@Module({
  imports: [IngestionModule],
  controllers: [AchievimentsController],
  providers: [AchievimentsService, AchievementsRepository],
  exports: [AchievimentsService],
})
export class AchievimentsModule { }
