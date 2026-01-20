import { PartialType } from '@nestjs/swagger';
import { CreateAchievimentDto } from './create-achieviment.dto';

export class UpdateAchievimentDto extends PartialType(CreateAchievimentDto) {}
