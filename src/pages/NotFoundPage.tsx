import React from 'react';
import { PageId } from '../types';
import { TreePine, Home } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (page: PageId) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="font-sans text-stone-800 bg-stone-50 min-h-[60vh] flex items-center justify-center p-6 text-center">
      <div className="max-w-md bg-white p-10 rounded-3xl border border-stone-200 shadow-lg space-y-4">
        <TreePine className="w-16 h-16 text-emerald-800 mx-auto" />
        <h1 className="text-3xl font-black font-serif text-emerald-950">404 - Page Not Found</h1>
        <p className="text-stone-600 text-xs sm:text-sm">
          The page or service you are looking for has been pruned or moved.
        </p>
        <button
          onClick={() => onNavigate('home')}
          className="px-6 py-3 bg-emerald-900 text-white font-bold rounded-xl text-xs hover:bg-emerald-950 transition-colors inline-flex items-center gap-2"
        >
          <Home className="w-4 h-4 text-amber-400" />
          <span>Return to Homepage</span>
        </button>
      </div>
    </div>
  );
};
