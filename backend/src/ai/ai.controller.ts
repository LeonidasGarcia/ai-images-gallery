import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { AiService } from './ai.service';
import { GenerateDto } from './dto/generate.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate')
  async generate(@Body() generateDto: GenerateDto) {
    try {
      return await this.aiService.generate(generateDto.prompt);
    } catch (error: any) {
      if (error.message === 'INVALID_HF_KEY') {
        throw new HttpException(
          { error: 'INVALID_HF_KEY', message: 'Invalid Hugging Face API key' },
          HttpStatus.UNAUTHORIZED,
        );
      }
      if (error.message === 'HF_RATE_LIMIT') {
        throw new HttpException(
          { error: 'HF_RATE_LIMIT', message: 'Hugging Face rate limit exceeded' },
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
      if (error.message?.startsWith('HF_ERROR:')) {
        throw new HttpException(
          { error: 'HF_ERROR', message: error.message.replace('HF_ERROR: ', '') },
          HttpStatus.BAD_GATEWAY,
        );
      }
      throw new HttpException(
        { error: 'GENERATION_FAILED', message: 'Image generation failed' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
