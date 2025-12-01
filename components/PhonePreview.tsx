import React from 'react';
import { ScriptData } from '../types';
import { Copy, Video, Instagram, Check } from 'lucide-react';

interface PhonePreviewProps {
  script: ScriptData;
}

const PhonePreview: React.FC<PhonePreviewProps> = ({ script }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    const textToCopy = `TITLE: ${script.title}\nHOOK: ${script.hook}\n\nPOINTS:\n${script.points.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\nCTA: ${script.cta}\n\nCAPTION:\n${script.caption}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCapCutSearch = () => {
    const query = encodeURIComponent(script.capcutKeywords + " template");
    window.open(`https://www.google.com/search?q=site:capcut.com+${query}`, '_blank');
  };

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Phone Frame */}
      <div className="bg-black rounded-[3rem] p-4 phone-frame border-4 border-slate-700 relative overflow-hidden">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-black rounded-b-2xl z-20"></div>

        {/* Screen Content */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 h-[680px] rounded-[2rem] overflow-y-auto no-scrollbar relative text-white">
          
          {/* Header */}
          <div className="sticky top-0 bg-slate-900/90 backdrop-blur-md p-4 pt-8 z-10 border-b border-white/10 flex justify-between items-center">
            <span className="font-bold text-sm">Script Preview</span>
            <Instagram size={18} className="text-brand-insta" />
          </div>

          <div className="p-5 space-y-6">
            
            {/* Hook Section */}
            <div className="bg-white/5 p-4 rounded-xl border border-brand-start/30">
              <span className="text-xs uppercase tracking-wider text-brand-start font-bold">The Hook (0-3s)</span>
              <p className="text-lg font-display font-bold mt-1 leading-tight">{script.hook}</p>
            </div>

            {/* Visual Direction */}
            <div className="bg-blue-500/10 p-3 rounded-lg border border-blue-500/20">
              <span className="text-[10px] uppercase tracking-wider text-blue-400 font-bold">Visual Direction</span>
              <p className="text-sm text-blue-100 mt-1 italic">{script.visualDirection}</p>
            </div>

            {/* Content Body */}
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">Key Points</span>
              {script.points.map((point, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </div>
                  <p className="text-sm leading-snug">{point}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="bg-brand-end/10 p-4 rounded-xl border border-brand-end/30 text-center">
              <span className="text-xs uppercase tracking-wider text-brand-end font-bold">Call To Action</span>
              <p className="text-base font-bold mt-1">{script.cta}</p>
            </div>

             {/* Caption */}
             <div className="bg-black/40 p-3 rounded-lg text-xs text-slate-400">
              <span className="block text-[10px] uppercase text-slate-500 mb-1">Caption</span>
              {script.caption}
            </div>
          </div>

          {/* Bottom Actions inside Phone */}
          <div className="sticky bottom-0 p-4 bg-gradient-to-t from-black to-transparent pt-10 space-y-3">
            <button 
              onClick={handleCapCutSearch}
              className="w-full py-3 bg-white text-black rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"
            >
              <Video size={16} />
              Find "{script.capcutKeywords}" Template
            </button>
             <button 
              onClick={handleCopy}
              className="w-full py-3 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied!" : "Copy Script"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhonePreview;