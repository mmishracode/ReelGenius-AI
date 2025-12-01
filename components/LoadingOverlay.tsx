import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingOverlayProps {
  message: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full p-8 animate-in fade-in duration-500">
      <div className="relative">
        <div className="absolute inset-0 bg-brand-start blur-xl opacity-20 rounded-full animate-pulse"></div>
        <Loader2 className="w-16 h-16 text-brand-end animate-spin relative z-10" />
      </div>
      <h2 className="mt-8 text-2xl font-display font-bold text-white tracking-wide text-center">
        {message}
      </h2>
      <p className="mt-2 text-slate-400 text-center">Consulting the algorithm gods...</p>
    </div>
  );
};

export default LoadingOverlay;