import { useState } from 'react';

interface Props {
  onGenerate: (prompt: string) => void;
  disabled: boolean;
}

export function GeneratorForm({ onGenerate, disabled }: Props) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !disabled) {
      onGenerate(prompt.trim());
      setPrompt('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex flex-col gap-3 max-w-2xl mx-auto">
        <input
          type="text"
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Describe the image you want to generate..."
          disabled={disabled}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 
                     bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                     focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent
                     disabled:opacity-50 disabled:cursor-not-allowed
                     placeholder:text-gray-400 dark:placeholder:text-gray-500"
        />
        <button
          type="submit"
          disabled={disabled || !prompt.trim()}
          className="px-6 py-3 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400
                     text-white font-medium rounded-lg transition-colors duration-200
                     disabled:cursor-not-allowed"
        >
          {disabled ? 'Generating...' : 'Generate Image'}
        </button>
      </div>
    </form>
  );
}
