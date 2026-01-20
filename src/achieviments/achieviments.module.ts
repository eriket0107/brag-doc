import { Module } from '@nestjs/common';
import { AchievimentsService } from './achieviments.service';
import { AchievimentsController } from './achieviments.controller';

@Module({
  controllers: [AchievimentsController],
  providers: [AchievimentsService],
})
export class AchievimentsModule { }
