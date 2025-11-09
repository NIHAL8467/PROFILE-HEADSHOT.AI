
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { OptionsPanel } from './components/OptionsPanel';
import { ResultDisplay, Gallery, PreviewModal } from './components/ResultDisplay';
import { Footer } from './components/Footer';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import type { GenerationOptions, GalleryItem } from './types';
import { AIEngine, Outfit, Background } from './types';
import { generateHeadshot } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const [options, setOptions] = useState<GenerationOptions>({
    engine: AIEngine.NanoBanana,
    removeBackground: true,
    outfit: Outfit.FormalSuit,
    customOutfitPrompt: '',
    background: Background.Studio,
    blurBackground: false,
    enhance: true,
    faceRetouch: false,
    studioLighting: true,
  });

  const handleImageUpload = (imageDataUrl: string) => {
    setOriginalImage(imageDataUrl);
    setGeneratedImage(null);
    setError(null);
    setGallery([]);
  };
  
  const handleReset = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
    setGallery([]);
    setSelectedImage(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!originalImage) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);

    try {
      const result = await generateHeadshot(originalImage, options);
      setGeneratedImage(result);
      if(originalImage) {
          setGallery(prev => [...prev, { original: originalImage, generated: result }]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred during generation.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, options]);

  const handleSelectImage = (image: GalleryItem) => {
    setSelectedImage(image);
  };
  
  const handleCloseModal = () => {
    setSelectedImage(null);
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {!originalImage ? (
            <ImageUploader onImageUpload={handleImageUpload} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="flex flex-col gap-8">
                <OptionsPanel options={options} setOptions={setOptions} onGenerate={handleGenerate} onReset={handleReset} isDisabled={isLoading} />
              </div>

              <div className="relative">
                {isLoading && (
                  <div className="absolute inset-0 bg-gray-900 bg-opacity-75 flex flex-col items-center justify-center rounded-xl z-10">
                    <LoadingSpinner />
                    <p className="text-white mt-4 text-lg">Generating your headshot...</p>
                  </div>
                )}
                {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md mb-4" role="alert"><p>{error}</p></div>}
                
                <ResultDisplay
                  generatedImage={generatedImage}
                />
              </div>
              {gallery.length > 0 && (
                <Gallery images={gallery} onImageClick={handleSelectImage} />
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
      {selectedImage && (
        <PreviewModal 
            image={selectedImage} 
            onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default App;
