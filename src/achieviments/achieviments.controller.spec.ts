import { Test, TestingModule } from '@nestjs/testing';
import { AchievimentsController } from './achieviments.controller';
import { AchievimentsService } from './achieviments.service';

describe('AchievimentsController', () => {
  let controller: AchievimentsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AchievimentsController],
      providers: [AchievimentsService],
    }).compile();

    controller = module.get<AchievimentsController>(AchievimentsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
