import type { GalleryItem, GenerateResponse } from '../types/gallery';

const API_URL = 'http://localhost:3000';

export const api = {
  async getGalleryItems(): Promise<GalleryItem[]> {
    const response = await fetch(`${API_URL}/gallery`);
    if (!response.ok) throw new Error('Failed to fetch gallery items');
    return response.json();
  },

  async generateImage(prompt: string): Promise<GenerateResponse> {
    const response = await fetch(`${API_URL}/ai/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });
    
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      const error = new Error(data.message || 'Failed to generate image') as any;
      error.code = data.error;
      throw error;
    }
    return response.json();
  },

  async deleteItem(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/gallery/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete item');
  },
};
