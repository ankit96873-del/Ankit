
import React from 'react';
import type { Page } from '../types';
import Button from '../components/Button';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="relative text-center py-20 md:py-32 rounded-lg overflow-hidden flex items-center justify-center min-h-[70vh]">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('https://picsum.photos/seed/salon/1200/800')", filter: 'brightness(0.4)' }}
      ></div>
      <div className="relative z-10 p-8 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold font-serif mb-4 text-white shadow-xl">Welcome to S.K Hair Saloon</h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
          Discover your next look. Modern styles, classic cuts, and the power of AI to visualize your transformation.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button onClick={() => onNavigate('try-on')} variant="primary" className="text-lg">
            Try New Hairstyles
          </Button>
          <Button onClick={() => onNavigate('services')} variant="secondary" className="text-lg">
            View Services
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
