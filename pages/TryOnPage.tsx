
import React, { useState, useCallback } from 'react';
import { HAIRSTYLES } from '../constants';
import type { Hairstyle } from '../types';
import { editImageWithGemini } from '../services/geminiService';
import LoadingSpinner from '../components/LoadingSpinner';
import Button from '../components/Button';

const UploadIcon = () => (
    <svg className="w-12 h-12 mx-auto text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);


const TryOnPage: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedHairstyle, setSelectedHairstyle] = useState<Hairstyle | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [brightness, setBrightness] = useState(100);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if(file.size > 4 * 1024 * 1024) {
          setError("File is too large. Please upload an image under 4MB.");
          return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
        setOriginalImageFile(file);
        setGeneratedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = useCallback(async () => {
    if (!originalImage || !originalImageFile) {
      setError('Please upload an image first.');
      return;
    }
    if (!selectedHairstyle && !customPrompt) {
      setError('Please select a hairstyle or enter a custom prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
        const base64Data = originalImage.split(',')[1];
        const fullPrompt = `Please edit the photo of the person to give them ${selectedHairstyle?.description || ''}. ${customPrompt}`.trim();

        const result = await editImageWithGemini(base64Data, originalImageFile.type, fullPrompt);
        setGeneratedImage(result);
    } catch (err: any) {
        setError(err.toString());
    } finally {
        setIsLoading(false);
    }
  }, [originalImage, originalImageFile, selectedHairstyle, customPrompt]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-serif text-amber-400">AI Hairstyle Try-On</h1>
        <p className="mt-2 text-lg text-gray-300">Upload your photo, pick a style, and see your new look!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Controls Column */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-amber-400 border-b-2 border-amber-500/20 pb-2">1. Upload Your Photo</h2>
            <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    {originalImage ? (
                        <img src={originalImage} alt="User upload" className="mx-auto h-48 w-auto rounded-lg shadow-md"/>
                    ) : (
                        <UploadIcon />
                    )}
                    <div className="flex text-sm text-gray-400 justify-center">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-gray-700 rounded-md font-medium text-amber-400 hover:text-amber-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-800 focus-within:ring-amber-500 px-3 py-1">
                            <span>Upload a file</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={handleFileChange} />
                        </label>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG up to 4MB</p>
                </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-amber-400 border-b-2 border-amber-500/20 pb-2">2. Choose a Style</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {HAIRSTYLES.map((style) => (
                    <div key={style.name} onClick={() => setSelectedHairstyle(style)} className={`cursor-pointer rounded-lg overflow-hidden border-4 transition-all duration-300 ${selectedHairstyle?.name === style.name ? 'border-amber-500 scale-105' : 'border-transparent hover:border-amber-400/50'}`}>
                        <img src={style.image} alt={style.name} className="w-full h-24 object-cover" />
                        <p className="bg-gray-900 text-center text-xs p-1 truncate">{style.name}</p>
                    </div>
                ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4 text-amber-400 border-b-2 border-amber-500/20 pb-2">3. Refine (Optional)</h2>
            <textarea
                className="w-full p-2 bg-gray-700 rounded-md border border-gray-600 focus:ring-amber-500 focus:border-amber-500 transition"
                rows={2}
                placeholder="e.g., 'make it blonde', 'add a retro filter', 'remove the glasses'"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
            />
          </div>
          
          <Button onClick={handleGenerate} disabled={isLoading || !originalImage}>
            {isLoading ? 'Generating...' : 'Generate New Look'}
          </Button>
        </div>

        {/* Result Column */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg min-h-[500px] flex flex-col justify-center items-center">
            <h2 className="text-2xl font-semibold mb-4 text-amber-400 self-start">Your Transformation</h2>
            <div className="w-full flex-grow flex justify-center items-center border-2 border-gray-600 border-dashed rounded-md p-4">
            {isLoading ? (
                <LoadingSpinner />
            ) : error ? (
                <div className="text-center text-red-400">
                    <p className="font-bold">An error occurred:</p>
                    <p className="text-sm">{error}</p>
                </div>
            ) : generatedImage ? (
                <div className="w-full space-y-4">
                    <img src={generatedImage} alt="Generated hairstyle" className="max-w-full max-h-[400px] mx-auto rounded-lg shadow-xl" style={{ filter: `brightness(${brightness}%)` }}/>
                     <div className="flex items-center space-x-3">
                        <label htmlFor="brightness" className="text-sm text-gray-300">Brightness:</label>
                        <input type="range" id="brightness" min="50" max="150" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-amber-500" />
                    </div>
                </div>
            ) : (
                <p className="text-gray-500">Your generated image will appear here.</p>
            )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default TryOnPage;
