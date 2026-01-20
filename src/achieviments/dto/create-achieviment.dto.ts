import { IsString, IsInt, IsOptional, IsJSON, } from 'class-validator';

export class CreateAchievimentDto {
  @IsString()
  @IsOptional()
  id?: string;

  @IsString()
  @IsOptional()
  slug: string;

  @IsString()
  @IsOptional()
  content: string;

  @IsJSON()
  @IsOptional()
  metadata: any;

  @IsString()
  userId: string;

  @IsString()
  filePath: string;

  @IsOptional()
  embedding?: number[];
}
