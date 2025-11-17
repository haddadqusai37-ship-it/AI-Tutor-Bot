
export type Feature = 'chat' | 'simplifier' | 'quiz';

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface QuizAttempt {
  questions: QuizQuestion[];
  userAnswers: { [key: number]: string };
  isSubmitted: boolean;
}
