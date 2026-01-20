import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  HttpStatus,
  HttpCode,
  Request,
  Query,
} from '@nestjs/common';
import { AchievimentsService } from './achieviments.service';
import { CreateAchievimentDto } from './dto/create-achieviment.dto';
import { UpdateAchievimentDto } from './dto/update-achieviment.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes, ApiOperation, ApiResponse } from '@nestjs/swagger';

const userId = '3e6ac048-aa73-4448-8913-2a13d004056e';

@Controller('achieviments')
export class AchievimentsController {
  constructor(private readonly achievimentsService: AchievimentsService) { }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new achieviment' })
  @ApiResponse({ status: 201, description: 'Achieviment created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  async create(@Body() createAchievimentDto: CreateAchievimentDto,
    @Request() req, @UploadedFile()
    file: Express.Multer.File) {
    return await this.achievimentsService.create({
      ...createAchievimentDto,
      userId,
    }, file);
  }
}
