import { useGallery } from './hooks/useGallery';
import { GeneratorForm } from './components/GeneratorForm';
import { GalleryGrid } from './components/GalleryGrid';
import { ErrorBanner } from './components/ErrorBanner';
import './index.css';

function App() {
  const { items, loading, generating, error, generateImage, deleteItem, refresh } = useGallery();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            AI Image Gallery
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Generate stunning images with AI and create your personal gallery
          </p>
        </header>

        <ErrorBanner message={error} onDismiss={refresh} />

        <GeneratorForm onGenerate={generateImage} disabled={generating} />

        <GalleryGrid items={items} loading={loading} onDelete={deleteItem} />
      </div>
    </div>
  );
}

export default App;
