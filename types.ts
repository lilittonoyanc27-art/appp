export type AppLanguage = 'ru' | 'hy'; // Russian or Armenian UI explanations

export interface WordItem {
  id: string;
  spanish: string;
  phonetics: string; // Phonetic transcription
  translation: {
    ru: string;
    hy: string;
  };
  example: string; // Simple Spanish example sentence
  exampleTranslation: {
    ru: string;
    hy: string;
  };
  category: string;
}

export interface PronunciationRule {
  id: string;
  letter: string;
  title: {
    ru: string;
    hy: string;
  };
  explanation: {
    ru: string;
    hy: string;
  };
  exampleWord: string;
  exampleTranslation: {
    ru: string;
    hy: string;
  };
  soundCategory: 'vowel' | 'consonant' | 'combination';
}

export interface UserProgress {
  score: number;
  streak: number;
  completedCategories: string[];
}

export interface PuzzlePiece {
  id: string;
  text: string;
  correctIndex: number;
}
