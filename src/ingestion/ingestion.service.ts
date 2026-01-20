import { Injectable } from '@nestjs/common';
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

import { TaskType } from '@google/generative-ai';

import { env } from '@/env';
import { ILogger, LoggerService } from '@/utils/logger/logger.service';


@Injectable()
export class IngestionService {
  private readonly aiService: GoogleGenerativeAIEmbeddings;
  private readonly splitter: RecursiveCharacterTextSplitter;
  private readonly logger: ILogger;

  constructor(
    private readonly loggerService: LoggerService,
  ) {
    this.aiService = new GoogleGenerativeAIEmbeddings({
      model: "text-embedding-004",
      apiKey: env.GOOGLE_API_KEY,
      taskType: TaskType.RETRIEVAL_DOCUMENT,
    });
    this.logger = this.loggerService.logger('Ingestion');
    this.splitter = RecursiveCharacterTextSplitter.fromLanguage('markdown', { chunkSize: 768, chunkOverlap: 80 });
  }


  async splitText(text: string) {
    const texts = await this.splitter.splitText(text)
    return texts;
  }

  async ingest(content: string) {
    const texts = await this.splitter.splitText(content);
    const vectors = await this.aiService.embedDocuments(texts);

    return { vectors, chunks: texts, chunksProcessed: texts.length };
  }

  async embedDocument(document: string) {
    const vector = await this.aiService.embedQuery(document);
    this.logger.info(`Embedded document: ${document}`);
    return vector;
  }

  async embedQuery(query: string) {
    return this.embedDocument(query);
  }
}

