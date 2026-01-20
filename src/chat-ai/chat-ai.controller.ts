import { Controller, Get, Param, Query } from '@nestjs/common';
import { ChatAiService } from './chat-ai.service';



@Controller('chat-ai')
export class ChatAiController {
  constructor(
    private readonly chatAiService: ChatAiService,
  ) { }

  @Get('star-story')
  async generateStarStory(@Query('query') query: string, @Param('userId') userId: string) {
    return this.chatAiService.generateStarStory(query, userId);
  }

}
