import { Injectable } from '@nestjs/common';
import { IngestionService } from '@/ingestion/ingestion.service';
import { AchievimentsService } from '@/achieviments/achieviments.service';
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { env } from '@/env';

@Injectable()
export class ChatAiService {
  private readonly chatService: ChatGoogleGenerativeAI;

  constructor(
    private readonly ingestion: IngestionService,
    private readonly achievements: AchievimentsService,
  ) {
    this.chatService = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      apiKey: env.GOOGLE_API_KEY,
    });
  }

  async generateStarStory(userQuery: string, userId: string) {
    const queryVector = await this.ingestion.embedQuery(userQuery);

    const context = await this.achievements.findSimilar(queryVector, userId);
    const contextText = context.map(c => c.content).join("\n\n---\n\n");
    console.log(contextText);

    const prompt = `
      You are an expert SWE Career Coach. 
      Use the following documentation from the user's career to answer the query.
      
      DOCUMENTS:
      ${contextText}

      QUERY: ${userQuery}

      FORMAT: Respond using the STAR method (Situation, Task, Action, Result). 
      If the documents don't have enough info for a section, say "Context not found."
    `;

    // 4. Call Gemini
    return this.callGemini(prompt);
  }

  private async callGemini(prompt: string) {
    const response = await this.chatService.invoke(prompt);
    return response.content;
  }
}
