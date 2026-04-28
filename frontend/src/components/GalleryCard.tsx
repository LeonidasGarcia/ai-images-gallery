import type { GalleryItem } from '../types/gallery';

interface Props {
  item: GalleryItem;
  onDelete: (id: string) => void;
}

export function GalleryCard({ item, onDelete }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg 
                    border border-gray-200 dark:border-gray-700 transition-transform hover:scale-[1.02]">
      <div className="relative">
        <img
          src={item.image_url}
          alt={item.prompt}
          className="w-full aspect-square object-cover"
        />
        <button
          onClick={() => onDelete(item.id)}
          className="absolute top-2 right-2 p-2 bg-red-500/80 hover:bg-red-600 
                     text-white rounded-full transition-colors"
          title="Delete image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      <div className="p-4">
        <p className="text-sm font-medium text-violet-600 dark:text-violet-400 mb-2">
          "{item.prompt}"
        </p>
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          {item.description}
        </p>
      </div>
    </div>
  );
}
