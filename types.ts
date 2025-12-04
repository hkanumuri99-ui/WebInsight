export interface AnalysisResult {
  markdown: string;
  groundingChunks: GroundingChunk[];
  score?: number;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface AnalysisState {
  status: 'idle' | 'loading' | 'success' | 'error';
  data: AnalysisResult | null;
  error: string | null;
}

export enum SectionType {
  SUMMARY = 'SUMMARY',
  INSIGHTS = 'INSIGHTS',
  COMPETITORS = 'COMPETITORS',
  RECOMMENDATIONS = 'RECOMMENDATIONS'
}