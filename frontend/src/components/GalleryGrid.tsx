import type { GalleryItem } from '../types/gallery';
import { GalleryCard } from './GalleryCard';

interface Props {
  items: GalleryItem[];
  loading: boolean;
  onDelete: (id: string) => void;
}

export function GalleryGrid({ items, loading, onDelete }: Props) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-600"></div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          No images yet. Generate your first one!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map(item => (
        <GalleryCard key={item.id} item={item} onDelete={onDelete} />
      ))}
    </div>
  );
}
