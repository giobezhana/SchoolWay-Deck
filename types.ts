
export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  points?: string[];
  type: 'title' | 'content' | 'chart' | 'team';
  visualType?: 'traction' | 'market' | 'comparison' | 'metrics' | 'contact';
  mediaUrl?: string;
}

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface MarketData {
  name: string;
  value: number;
  color: string;
}

export interface TractionData {
  day: number;
  buses: number;
}
