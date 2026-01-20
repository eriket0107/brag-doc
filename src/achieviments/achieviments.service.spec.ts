import { Test, TestingModule } from '@nestjs/testing';
import { AchievimentsService } from './achieviments.service';

describe('AchievimentsService', () => {
  let service: AchievimentsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AchievimentsService],
    }).compile();

    service = module.get<AchievimentsService>(AchievimentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
