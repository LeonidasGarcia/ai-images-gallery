import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class AiService {
  private huggingFaceApiKey: string;
  private readonly HF_TEXT_API_URL =
    'https://router.huggingface.co/v1/chat/completions';
  private readonly HF_IMG_API_URL =
    'https://router.huggingface.co/nscale/v1/images/generations';

  constructor(
    private configService: ConfigService,
    private databaseService: DatabaseService,
  ) {
    this.huggingFaceApiKey = this.configService.get<string>('HF_TOKEN') || '';
  }

  async generateImage(prompt: string): Promise<string> {
    const model = 'stabilityai/stable-diffusion-xl-base-1.0';

    try {
      const response = await axios.post(
        this.HF_IMG_API_URL,
        {
          response_format: 'b64_json',
          prompt: prompt,
          model: model,
        },
        {
          headers: {
            Authorization: `Bearer ${this.huggingFaceApiKey}`,
            'Content-Type': 'application/json',
          },
          responseType: 'text',
        },
      );

      const responseData = JSON.parse(response.data);
      const b64 = responseData.data[0].b64_json;

      if (b64) {
        return `data:image/png;base64,${b64}`;
      }
      throw new Error('IMAGE_GENERATION_FAILED');
    } catch (error: any) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        throw new Error('INVALID_HF_KEY');
      }
      if (error.response?.status === 429) {
        throw new Error('HF_RATE_LIMIT');
      }
      if (error.response?.data?.error) {
        throw new Error(`HF_ERROR: ${error.response.data.error}`);
      }
      throw new Error('IMAGE_GENERATION_FAILED');
    }
  }

  async generateDescription(prompt: string): Promise<string> {
    const model = 'meta-llama/Llama-3.1-8B-Instruct:novita';

    const descriptionPrompt = `Write a creative and detailed description (2-3 sentences) for this image prompt: "${prompt}"`;

    try {
      const response = await axios.post(
        this.HF_TEXT_API_URL,
        {
          messages: [
            {
              role: 'user',
              content: descriptionPrompt,
            },
          ],
          model: model,
        },
        {
          headers: {
            Authorization: `Bearer ${this.huggingFaceApiKey}`,
            'Content-Type': 'application/json',
          },
        },
      );

      return (
        response.data.choices[0].message.content ||
        'A beautiful AI-generated image.'
      );
    } catch (error: any) {
      console.log(error);
      console.error(
        'Description generation failed:',
        error.response?.data || error.message,
      );
      return 'A beautiful AI-generated image.';
    }
  }

  async generate(prompt: string) {
    const [imageUrl, description] = await Promise.all([
      this.generateImage(prompt),
      this.generateDescription(prompt),
    ]);

    const galleryItem = await this.databaseService.createGalleryItem(
      prompt,
      imageUrl,
      description,
    );

    return galleryItem;
  }
}
