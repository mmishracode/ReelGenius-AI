import React from 'react';
import { TrendItem } from '../types';
import { TrendingUp, Sparkles } from 'lucide-react';

interface TrendCardProps {
  trend: TrendItem;
  onSelect: (trend: TrendItem) => void;
}

const TrendCard: React.FC<TrendCardProps> = ({ trend, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(trend)}
      className="group relative w-full text-left p-6 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-brand-start/50 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-brand-start/10 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 bg-slate-700/50 rounded-lg text-brand-start group-hover:scale-110 transition-transform">
          <TrendingUp size={24} />
        </div>
        <div className="flex items-center text-xs font-semibold text-brand-end bg-brand-end/10 px-2 py-1 rounded-full">
          <Sparkles size={12} className="mr-1" />
          Viral Now
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2 font-display">{trend.title}</h3>
      <p className="text-slate-300 text-sm mb-3 line-clamp-2">{trend.description}</p>
      
      <div className="text-xs text-slate-500 italic border-t border-slate-700/50 pt-3 mt-auto">
        "{trend.viralFactor}"
      </div>
    </button>
  );
};

export default TrendCard;