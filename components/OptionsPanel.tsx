
import React from 'react';
import type { GenerationOptions } from '../types';
import { AIEngine, Outfit, Background } from '../types';
import { AI_ENGINE_OPTIONS, OUTFIT_OPTIONS, BACKGROUND_OPTIONS } from '../constants';
import { Button } from './ui/Button';
import { Select } from './ui/Select';
import { Toggle } from './ui/Toggle';
import { Card } from './ui/Card';
import { SparklesIcon, PaintBrushIcon, CogIcon, UserIcon } from './icons';

interface OptionsPanelProps {
  options: GenerationOptions;
  setOptions: React.Dispatch<React.SetStateAction<GenerationOptions>>;
  onGenerate: () => void;
  onReset: () => void;
  isDisabled: boolean;
}

export const OptionsPanel: React.FC<OptionsPanelProps> = ({ options, setOptions, onGenerate, onReset, isDisabled }) => {
  const updateOption = <K extends keyof GenerationOptions,>(key: K, value: GenerationOptions[K]) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <Card title="AI Engine" icon={<CogIcon/>}>
        <Select
          id="ai-engine"
          label="Choose AI Engine"
          options={AI_ENGINE_OPTIONS}
          value={options.engine}
          onChange={(e) => updateOption('engine', e.target.value as AIEngine)}
        />
        <Toggle
          id="bg-removal"
          label="Auto-remove Background"
          enabled={options.removeBackground}
          onChange={(val) => updateOption('removeBackground', val)}
        />
      </Card>

      <Card title="Clothing Style" icon={<UserIcon />}>
        <div className="grid grid-cols-2 gap-2">
            {OUTFIT_OPTIONS.map(outfit => (
                <button
                    key={outfit}
                    onClick={() => updateOption('outfit', outfit)}
                    className={`p-3 text-sm rounded-lg border-2 transition-colors ${options.outfit === outfit ? 'bg-primary-100 dark:bg-primary-900 border-primary-500 text-primary-700 dark:text-primary-200' : 'bg-transparent border-gray-300 dark:border-gray-600 hover:border-primary-400'}`}
                >
                    {outfit}
                </button>
            ))}
        </div>
        {options.outfit === Outfit.Custom && (
            <div className="mt-4">
                <label htmlFor="custom-outfit" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Describe the outfit:
                </label>
                <input
                    type="text"
                    id="custom-outfit"
                    value={options.customOutfitPrompt || ''}
                    onChange={(e) => updateOption('customOutfitPrompt', e.target.value)}
                    placeholder="e.g., a black turtleneck sweater"
                    className="block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-gray-900 dark:text-gray-100"
                />
            </div>
        )}
      </Card>

      <Card title="Background" icon={<PaintBrushIcon />}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
            {BACKGROUND_OPTIONS.map(bg => (
                <button
                    key={bg}
                    onClick={() => updateOption('background', bg)}
                    className={`p-3 text-sm rounded-lg border-2 transition-colors ${options.background === bg ? 'bg-primary-100 dark:bg-primary-900 border-primary-500 text-primary-700 dark:text-primary-200' : 'bg-transparent border-gray-300 dark:border-gray-600 hover:border-primary-400'}`}
                >
                    {bg}
                </button>
            ))}
        </div>
         <Toggle
          id="blur-bg"
          label="Blur Background"
          enabled={options.blurBackground}
          onChange={(val) => updateOption('blurBackground', val)}
        />
      </Card>

       <Card title="AI Enhancements" icon={<SparklesIcon />}>
         <div className="space-y-3">
            <Toggle
                id="enhance"
                label="Improve Brightness & Color"
                enabled={options.enhance}
                onChange={(val) => updateOption('enhance', val)}
            />
            <Toggle
                id="face-retouch"
                label="Face Retouch (Smooth Skin)"
                enabled={options.faceRetouch}
                onChange={(val) => updateOption('faceRetouch', val)}
            />
            <Toggle
                id="studio-lighting"
                label="Studio Lighting Effect"
                enabled={options.studioLighting}
                onChange={(val) => updateOption('studioLighting', val)}
            />
         </div>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button onClick={onGenerate} disabled={isDisabled} className="w-full">
            <SparklesIcon />
            {isDisabled ? 'Generating...' : 'Generate Headshot'}
        </Button>
        <Button onClick={onReset} variant="secondary" disabled={isDisabled} className="w-full">
            Start Over
        </Button>
      </div>
    </div>
  );
};
