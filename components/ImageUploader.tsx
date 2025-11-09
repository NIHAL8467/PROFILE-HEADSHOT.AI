
import React, { useState, useCallback } from 'react';
import { Button } from './ui/Button';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  onImageUpload: (imageDataUrl: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (file: File | null) => {
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageUpload(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);
  
  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, []);

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
        Create Your Professional Headshot
      </h2>
      <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
        Upload a photo and let our AI transform it into a stunning, studio-quality headshot in seconds.
      </p>

      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`mt-8 p-8 border-2 border-dashed rounded-xl transition-colors duration-300 ${isDragging ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-300 dark:border-gray-600'}`}
      >
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <UploadIcon />
          </div>
          <p className="text-gray-500 dark:text-gray-400">Drag & drop your photo here</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">or</p>
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept="image/jpeg,image/png"
            onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
          />
          <Button onClick={() => document.getElementById('file-upload')?.click()}>
            Browse Files
          </Button>
          <p className="text-xs text-gray-400 dark:text-gray-500 pt-2">Supports JPG, PNG</p>
        </div>
      </div>
      <div className="mt-8">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Don't have a photo?</p>
        <Button 
          variant="secondary"
          onClick={() => onImageUpload('https://picsum.photos/seed/sample/800/1200')}
        >
          Try a Sample Photo
        </Button>
      </div>
    </div>
  );
};
