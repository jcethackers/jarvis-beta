export interface Note {
  type: 'Top' | 'Heart' | 'Base';
  description: string;
  intensity: number; // 0-100
  color: string;
}

export interface PerfumeRecommendation {
  name: string;
  tagline: string;
  description: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  mood: string;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  text: string;
  image: string;
  colorHex: string;
}