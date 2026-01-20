import { Injectable } from '@nestjs/common';
import { CreateAchievimentDto } from './dto/create-achieviment.dto';
import { UpdateAchievimentDto } from './dto/update-achieviment.dto';

@Injectable()
export class AchievimentsService {
  create(createAchievimentDto: CreateAchievimentDto) {
    return 'This action adds a new achieviment';
  }

  findAll() {
    return `This action returns all achieviments`;
  }

  findOne(id: number) {
    return `This action returns a #${id} achieviment`;
  }

  update(id: number, updateAchievimentDto: UpdateAchievimentDto) {
    return `This action updates a #${id} achieviment`;
  }

  remove(id: number) {
    return `This action removes a #${id} achieviment`;
  }
}
