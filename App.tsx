import React, { useState } from 'react';
import { fetchTrendingTopics, generateReelScript } from './services/geminiService';
import { AppState, TrendItem } from './types';
import LoadingOverlay from './components/LoadingOverlay';
import TrendCard from './components/TrendCard';
import PhonePreview from './components/PhonePreview';
import { Search, Sparkles, ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    status: 'idle',
    trends: [],
    selectedTrend: null,
    generatedScript: null,
    sources: [],
    error: undefined
  });

  const startSearch = async () => {
    setState(prev => ({ ...prev, status: 'searching', error: undefined }));
    try {
      const { trends, sources } = await fetchTrendingTopics();
      setState(prev => ({ 
        ...prev, 
        status: 'selecting', 
        trends, 
        sources 
      }));
    } catch (e) {
      setState(prev => ({ 
        ...prev, 
        status: 'error', 
        error: "Failed to fetch trends. Please try again." 
      }));
    }
  };

  const handleTrendSelect = async (trend: TrendItem) => {
    setState(prev => ({ ...prev, selectedTrend: trend, status: 'generating' }));
    try {
      const script = await generateReelScript(trend);
      setState(prev => ({ 
        ...prev, 
        status: 'complete', 
        generatedScript: script 
      }));
    } catch (e) {
      setState(prev => ({ 
        ...prev, 
        status: 'error', 
        error: "Failed to generate script. Please try again." 
      }));
    }
  };

  const reset = () => {
    setState({
      status: 'idle',
      trends: [],
      selectedTrend: null,
      generatedScript: null,
      sources: []
    });
  };

  const backToSelection = () => {
    setState(prev => ({
      ...prev,
      status: 'selecting',
      selectedTrend: null,
      generatedScript: null
    }));
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-brand-start selection:text-white pb-20">
      
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-[#0F172A]/80 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="bg-gradient-to-tr from-brand-start to-brand-end p-2 rounded-lg">
              <Sparkles size={20} className="text-white" />
            </div>
            <h1 className="text-2xl font-display font-bold tracking-tight">ReelGenius</h1>
          </div>
          {state.status !== 'idle' && (
             <button onClick={reset} className="text-sm text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
               <RefreshCw size={14} /> Start Over
             </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-10">
        
        {/* Error State */}
        {state.status === 'error' && (
           <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-6 rounded-2xl text-center mb-8">
             <p className="font-bold mb-2">Oops!</p>
             <p>{state.error}</p>
             <button onClick={reset} className="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-sm transition-colors">Try Again</button>
           </div>
        )}

        {/* Idle State - Hero */}
        {state.status === 'idle' && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-5xl md:text-7xl font-display font-black leading-tight">
              Create <span className="gradient-text">Viral Reels</span><br />
              in Seconds.
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl">
              Our AI agent scans real-time social media trends to find the hottest audio & memes, then writes a killer script for you.
            </p>
            
            <button 
              onClick={startSearch}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-white/10 font-display rounded-full hover:bg-white/20 hover:scale-105 active:scale-95 ring-1 ring-white/50"
            >
              <span className="mr-2">Find Trends Now</span>
              <Search className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <div className="absolute inset-0 -z-10 rounded-full blur-xl bg-gradient-to-r from-brand-start to-brand-end opacity-40 group-hover:opacity-60 transition-opacity duration-200" />
            </button>
          </div>
        )}

        {/* Searching State */}
        {state.status === 'searching' && (
          <LoadingOverlay message="Scanning TikTok & Instagram for live trends..." />
        )}

        {/* Selecting State */}
        {state.status === 'selecting' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-display font-bold">Trending Right Now</h2>
              <span className="text-sm text-brand-end font-semibold bg-brand-end/10 px-3 py-1 rounded-full border border-brand-end/20">
                Live Data
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {state.trends.map((trend) => (
                <TrendCard 
                  key={trend.id} 
                  trend={trend} 
                  onSelect={handleTrendSelect} 
                />
              ))}
            </div>

            {/* Sources Display */}
            {state.sources.length > 0 && (
              <div className="mt-12 pt-8 border-t border-slate-800">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Sources Found</h4>
                <div className="flex flex-wrap gap-3">
                  {state.sources.map((source, idx) => (
                    <a 
                      key={idx}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs text-slate-400 hover:text-brand-start transition-colors bg-slate-900 border border-slate-700 px-3 py-2 rounded-lg"
                    >
                      <ExternalLink size={10} />
                      <span className="truncate max-w-[200px]">{source.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Generating State */}
        {state.status === 'generating' && (
          <LoadingOverlay message={`Crafting a viral script for "${state.selectedTrend?.title}"...`} />
        )}

        {/* Complete State */}
        {state.status === 'complete' && state.generatedScript && (
          <div className="flex flex-col lg:flex-row gap-12 items-start animate-in fade-in duration-500">
            
            {/* Left Column: Context & Instructions */}
            <div className="flex-1 space-y-8">
              <button 
                onClick={backToSelection} 
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold mb-4"
              >
                <ArrowLeft size={16} /> Back to Trends
              </button>
              
              <div>
                <h2 className="text-4xl font-display font-bold mb-4">{state.selectedTrend?.title}</h2>
                <div className="inline-block bg-brand-start/20 text-brand-start px-3 py-1 rounded-full text-sm font-bold mb-6">
                  Recommended Format
                </div>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  We've generated a high-retention script designed to keep viewers watching past the 3-second mark.
                </p>
                
                <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
                  <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                    <Sparkles size={18} className="text-yellow-400" />
                    Viral Tips
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-300">
                    <li className="flex gap-2">
                      <span className="text-brand-end font-bold">•</span>
                      Use the suggested audio immediately.
                    </li>
                    <li className="flex gap-2">
                      <span className="text-brand-end font-bold">•</span>
                      Keep cuts fast (every 1.5 - 2 seconds).
                    </li>
                    <li className="flex gap-2">
                      <span className="text-brand-end font-bold">•</span>
                      Make sure the text overlay is within the "safe zone".
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Phone Mockup */}
            <div className="flex-1 w-full flex justify-center lg:justify-end">
              <PhonePreview script={state.generatedScript} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;