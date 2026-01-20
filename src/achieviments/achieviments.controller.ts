import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { AchievimentsService } from './achieviments.service';
import { CreateAchievimentDto } from './dto/create-achieviment.dto';
import { UpdateAchievimentDto } from './dto/update-achieviment.dto';

@Controller('achieviments')
export class AchievimentsController {
  constructor(private readonly achievimentsService: AchievimentsService) { }

  @Post()
  create(@Body() createAchievimentDto: CreateAchievimentDto) {
    return this.achievimentsService.create(createAchievimentDto);
  }

  @Get()
  findAll() {
    return this.achievimentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.achievimentsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateAchievimentDto: UpdateAchievimentDto,
  ) {
    return this.achievimentsService.update(+id, updateAchievimentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.achievimentsService.remove(+id);
  }
}
