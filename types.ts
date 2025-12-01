
export interface Vocabulary {
  id: number;
  hanzi: string;
  pinyin: string;
  spanish: string;
  example: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  structure: string;
  explanation: string;
  examples: { hanzi: string; pinyin: string; spanish: string }[];
  type: 'complement' | 'conjunction' | 'approximation' | 'particle';
}

export interface QuizQuestion {
  id: string;
  type: 'fill-blank' | 'grammar';
  question: string; // The sentence with a blank or the question text
  options: string[]; // Options for multiple choice
  correctAnswer: string;
  explanation: string;
}

export enum AppView {
  VOCABULARY = 'VOCABULARY',
  GRAMMAR = 'GRAMMAR',
  EXERCISES = 'EXERCISES',
  VOCAB_PRACTICE = 'VOCAB_PRACTICE',
}
