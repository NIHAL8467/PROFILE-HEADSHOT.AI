
import React, { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { DownloadIcon, XIcon, CollectionIcon } from './icons';
import type { GalleryItem } from '../types';

// 1. Simplified ResultDisplay for the main page view
interface ResultDisplayProps {
  generatedImage: string | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ generatedImage }) => {
    const handleDownload = () => {
        if (!generatedImage) return;
        const link = document.createElement('a');
        link.href = generatedImage;
        link.download = 'ai-headshot-latest.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-4">
            <div className="relative aspect-[2/3] w-full max-w-lg mx-auto overflow-hidden rounded-xl shadow-2xl bg-gray-200 dark:bg-gray-700">
                {generatedImage ? (
                    <img
                        src={generatedImage}
                        alt="Generated Headshot"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <p className="text-white text-xl font-semibold text-center p-4">Your headshot will appear here</p>
                    </div>
                )}
            </div>
            
            {generatedImage && (
                <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                    <Button 
                        onClick={handleDownload}
                        className="w-full"
                    >
                        <DownloadIcon />
                        Download Latest
                    </Button>
                </div>
            )}
        </div>
    );
};

// 2. New Gallery component
interface GalleryProps {
    images: GalleryItem[];
    onImageClick: (image: GalleryItem) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ images, onImageClick }) => {
    return (
        <div className="mt-12 col-span-1 lg:col-span-2">
            <Card title="Your Generated Headshots" icon={<CollectionIcon />}>
                {images.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400">Your generated images will appear here.</p>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {images.map((image, index) => (
                            <div
                                key={index}
                                className="relative aspect-[2/3] rounded-lg overflow-hidden cursor-pointer group shadow-md"
                                onClick={() => onImageClick(image)}
                            >
                                <img
                                    src={image.generated}
                                    alt={`Generated headshot ${index + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <p className="text-white font-semibold text-center">View & Compare</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Card>
        </div>
    );
};


// 3. New PreviewModal component
interface PreviewModalProps {
  image: GalleryItem;
  onClose: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ image, onClose }) => {
  const [sliderValue, setSliderValue] = useState(50);
  
  const handleDownload = () => {
    if (!image.generated) return;
    const link = document.createElement('a');
    link.href = image.generated;
    link.download = `ai-headshot-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);
  
  return (
    <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col gap-4 p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 h-9 w-9 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center z-10 shadow-lg text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          aria-label="Close"
        >
          <XIcon className="h-5 w-5" />
        </button>

        <h3 className="text-center font-bold text-lg">Before & After</h3>

        <div className="flex-grow relative aspect-[2/3] w-full mx-auto overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-700">
            <img
                src={image.original}
                alt="Original"
                className="absolute inset-0 w-full h-full object-cover"
            />
            <img
                src={image.generated}
                alt="Generated"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
            />
            <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="absolute inset-0 w-full h-full cursor-ew-resize opacity-0"
                aria-label="Compare before and after"
            />
            <div 
                className="absolute top-0 bottom-0 bg-white w-1 pointer-events-none"
                style={{ left: `${sliderValue}%`, transform: 'translateX(-50%)' }}
            >
                <div className="absolute top-1/2 -translate-y-1/2 -left-4 bg-white rounded-full p-1 shadow-md border border-gray-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" /></svg>
                </div>
            </div>
        </div>
        
        <div className="flex-shrink-0 flex justify-center">
            <Button onClick={handleDownload}>
                <DownloadIcon />
                Download This Headshot
            </Button>
        </div>
      </div>
    </div>
  );
};
