export type RoastLevel = 'Clara' | 'Média-Clara' | 'Média' | 'Média-Escura' | 'Escura';

export interface CoffeeProfile {
  id: string;
  name: string;
  beach: string;
  tagline: string;
  roastLevel: RoastLevel;
  roastNumber: number; // 1 to 5
  altitude: string;
  origin: string;
  variety: string;
  process: string;
  sensoryNotes: string[];
  acidity: number; // 1 to 5
  body: number; // 1 to 5
  sweetness: number; // 1 to 5
  idealMoment: string;
  beachVibe: string;
  pairings: {
    name: string;
    description: string;
    category: 'Doce' | 'Salgado' | 'Fruta' | 'Queijo';
  }[];
  recommendedBrewMethods: string[];
  waterTemp: string;
  brewRatio: string;
  description: string;
  color: string;
  accentColor: string;
}

export interface BrewMethod {
  id: string;
  name: string;
  subtitle: string;
  iconName: string;
  waterTemp: string;
  tempRange: [number, number];
  ratio: string;
  grindSize: string;
  totalTime: string;
  bestForBeaches: string[];
  steps: {
    time: string;
    title: string;
    instruction: string;
  }[];
  baristaTip: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'system';
  text: string;
  timestamp: string;
  status?: 'sent' | 'delivered' | 'read';
  coffeeReferenceId?: string;
  brewMethodReferenceId?: string;
  audioDuration?: string;
  isAudio?: boolean;
}

export interface QuickPrompt {
  id: string;
  label: string;
  prompt: string;
  category: 'praias' | 'harmonizacao' | 'preparo' | 'temperatura' | 'momentos' | 'iniciante';
  icon: string;
}
