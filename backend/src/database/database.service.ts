import { Injectable } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DatabaseService {
  private supabase;

  constructor(private configService: ConfigService) {
    this.supabase = createClient(
      this.configService.get<string>('SUPABASE_URL')!,
      this.configService.get<string>('SUPABASE_ANON_KEY')!,
    );
  }

  async getGalleryItems() {
    const { data, error } = await this.supabase
      .from('gallery_items')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async createGalleryItem(prompt: string, imageUrl: string, description: string) {
    const { data, error } = await this.supabase
      .from('gallery_items')
      .insert([{ prompt, image_url: imageUrl, description }])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async deleteGalleryItem(id: string) {
    const { error } = await this.supabase
      .from('gallery_items')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { success: true };
  }
}
