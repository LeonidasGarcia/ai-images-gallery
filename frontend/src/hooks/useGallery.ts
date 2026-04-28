import { useState, useEffect } from 'react';
import { api } from '../services/api';
import type { GalleryItem } from '../types/gallery';

export function useGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getGalleryItems();
      setItems(data);
    } catch (err) {
      setError('Failed to load gallery items');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const generateImage = async (prompt: string) => {
    try {
      setGenerating(true);
      setError(null);
      const newItem = await api.generateImage(prompt);
      setItems(prev => [newItem, ...prev]);
    } catch (err: any) {
      const errorMessages: Record<string, string> = {
        INVALID_HF_KEY: 'Invalid Hugging Face API key. Please check your .env file.',
        HF_RATE_LIMIT: 'Hugging Face rate limit exceeded. Please try again later.',
        HF_ERROR: err.message || 'Hugging Face API error.',
        GENERATION_FAILED: 'Image generation failed. Please try again.',
      };
      setError(errorMessages[err.code] || err.message || 'Failed to generate image.');
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const deleteItem = async (id: string) => {
    try {
      await api.deleteItem(id);
      setItems(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      setError('Failed to delete item');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return {
    items,
    loading,
    generating,
    error,
    generateImage,
    deleteItem,
    refresh: fetchItems,
  };
}
