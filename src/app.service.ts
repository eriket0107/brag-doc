import { Injectable } from '@nestjs/common';
import { ILogger, LoggerService } from '@/utils/logger/logger.service';

@Injectable()
export class AppService {
  private logger: ILogger;

  constructor(private readonly loggerService: LoggerService) {
    this.logger = this.loggerService.createEntityLogger('hello_world');
  }

  getHello(): string {
    this.logger.info('Hello World');
    return 'Hello World!';
  }
}
