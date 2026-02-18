
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Language = 'Python' | 'JavaScript' | 'Java' | 'C++';

export interface Question {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: Difficulty;
  language: Language;
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  history: {
    questionId: string;
    selectedAnswer: number;
    isCorrect: boolean;
  }[];
  isFinished: boolean;
  timeLeft: number;
}
