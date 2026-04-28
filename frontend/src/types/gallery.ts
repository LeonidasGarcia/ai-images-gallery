export interface GalleryItem {
  id: string;
  prompt: string;
  image_url: string;
  description: string;
  created_at: string;
}

export interface GenerateResponse {
  id: string;
  prompt: string;
  image_url: string;
  description: string;
  created_at: string;
}
