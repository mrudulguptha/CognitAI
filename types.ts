
export enum AppMode {
  ASK = 'ask',
  STORY = 'story',
  GAME = 'game',
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  emotion?: 'happy' | 'thinking' | 'excited' | 'kind';
  timestamp: number;
}

export interface StoryOption {
  id: string;
  text: string;
  action: string;
}

export interface StoryState {
  currentText: string;
  options: StoryOption[];
  imageUrl?: string;
}

export interface GameState {
  question: string;
  options: string[];
  correctAnswer: number; // Changed from string to number (index of correct option)
  explanation: string;
  score: number;
  totalQuestions: number;
}
