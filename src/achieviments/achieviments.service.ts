import { Inject, Injectable } from '@nestjs/common';
import { CreateAchievimentDto } from './dto/create-achieviment.dto';
import { UpdateAchievimentDto } from './dto/update-achieviment.dto';
import { AchievementsRepository } from './achieviments.repository';
import { ILogger, LoggerService } from '@/utils/logger/logger.service';
import { IngestionService } from '@/ingestion/ingestion.service';


import path from 'path';
import * as fs from 'fs';
import { slugify } from '@/helpers/slugify';


@Injectable()
export class AchievimentsService {
  private logger: ILogger;
  @Inject(IngestionService)
  private ai: IngestionService;

  constructor(
    private readonly repository: AchievementsRepository,
    private readonly loggerService: LoggerService,
    private readonly ingestionService: IngestionService,
  ) {
    this.logger = this.loggerService.logger('achieviments');
    this.ai = this.ingestionService;
  }

  async create(createAchievimentDto: CreateAchievimentDto, file: Express.Multer.File) {
    const { userId } = createAchievimentDto;
    const logData = `${userId} | ${file.originalname}`

    let filePath: string

    if (file) {
      filePath = await this.saveFile(file);
    } else {
      throw new Error('No file uploaded');
    }

    const slug = slugify(file.originalname);
    const contentFile = await this.readFileContent(filePath);

    const metadata = contentFile.split('---')[1].trim().split('\n');
    const contentText = contentFile.split('---')[2].trim();

    const metadataParse = {}

    for (const metadataLine of metadata) {
      const [key, value] = metadataLine.split(':');
      metadataParse[key.toLowerCase().trim()] = value.trim();
    }

    try {
      const slugAlreadyExists = await this.repository.findBySlug(slug);

      if (!!slugAlreadyExists) {
        throw new Error('Achieviment already exists');
      }

      this.logger.info(`${logData} | Creating new achieviment...`);
      const { chunks, vectors } = await this.ai.ingest(contentText);


      this.logger.info(`${logData} | Ingested file...`);
      if (!chunks.length || !vectors.length) {
        throw new Error('Failed to ingest file');
      }

      const savePromises = chunks.map((chunk, index) => {
        return this.repository.create({
          userId,
          slug,
          filePath,
          content: chunk,
          metadata: metadataParse,
          embedding: vectors[index],
        });
      });

      await Promise.all(savePromises);

      this.logger.info(`${logData} | Finished creating new achieviment...`);
    } catch (error) {
      this.logger.error(`${logData} | Failed to create achieviment... ${JSON.stringify(error.message)}`);
      await this.deleteFile(filePath);
      throw new Error('Failed to create achieviment: ' + error.message);
    }
  }


  async saveFile(file: Express.Multer.File) {
    try {
      if (file.mimetype !== 'text/markdown' && file.mimetype !== 'application/octet-stream') {
        throw new Error('Invalid file type');
      }

      const uploadDir = path.join(process.cwd(), 'uploads');

      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filename = `${slugify(file.originalname)}.md`;
      const filePath = path.join(uploadDir, filename);

      await fs.promises.writeFile(filePath, file.buffer);

      return filePath;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to save file');
    }
  }
  async readFileContent(filePath: string) {
    try {
      const content = await fs.promises.readFile(filePath, 'utf-8');
      return content;
    } catch (error) {
      throw new Error('Failed to read file');
    }
  }
  async deleteFile(filePath: string) {
    try {
      await fs.promises.unlink(filePath);
    } catch (error) {
      console.log(error);
      throw new Error('Failed to delete file');
    }
  }

  async findRelevantNotes(userQuery: string, userId: string) {
    const logData = `${userId} | ${userQuery}`
    this.logger.info(`${logData} | Finding relevant notes...`);

    const embedding = await this.ai.embedDocument(userQuery);
    const results = await this.repository.findRelevantNotes(embedding, userId);

    return results;
  }

  async findSimilar(embedding: number[], userId: string) {
    return this.repository.findRelevantNotes(embedding, userId);
  }
}


