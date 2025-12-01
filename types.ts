export interface TrendItem {
  id: string;
  title: string;
  description: string;
  viralFactor: string;
}

export interface ScriptData {
  title: string;
  hook: string;
  points: string[];
  cta: string;
  caption: string;
  capcutKeywords: string;
  visualDirection: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AppState {
  status: 'idle' | 'searching' | 'selecting' | 'generating' | 'complete' | 'error';
  trends: TrendItem[];
  selectedTrend: TrendItem | null;
  generatedScript: ScriptData | null;
  sources: GroundingSource[];
  error?: string;
}