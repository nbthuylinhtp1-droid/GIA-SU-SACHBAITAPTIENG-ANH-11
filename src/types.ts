export type DifficultyLevel = 'nhan_biet' | 'thong_hieu' | 'van_dung' | 'tong_hop';

export type QuestionCategory = 'Pronunciation' | 'Vocabulary' | 'Grammar' | 'Reading' | 'Speaking' | 'Writing';

export interface Question {
  id: string;
  unitId: string;
  unitTitle: string;
  category: QuestionCategory;
  level: 'nhan_biet' | 'thong_hieu' | 'van_dung';
  question: string;
  context?: string; // Optional reading passage or conversation context
  options: string[];
  correctAnswer: number; // 0, 1, 2, 3
  explanation: string;
  ruleSummary?: string;
  audioText?: string;
}

export interface UnitInfo {
  id: string;
  title: string;
  vietnameseTitle: string;
  unitNumber: number | string;
  grammarFocus: string[];
  vocabFocus: string[];
  pronunciationFocus: string;
  isTest?: boolean;
}

export interface QuizConfig {
  studentName: string;
  studentClass: string;
  unitId: string; // 'all' or specific unit ID
  difficulty: DifficultyLevel;
  questionCount: number;
  mode: 'test' | 'practice'; // 'test' (timer + submission at end) or 'practice' (immediate feedback)
}

export interface UserAnswer {
  questionId: string;
  selectedOption: number;
  isCorrect: boolean;
  timeSpentSeconds?: number;
}

export interface QuizResult {
  config: QuizConfig;
  startTime: number;
  endTime: number;
  totalQuestions: number;
  correctCount: number;
  scoreTenScale: number; // 0 - 10
  answers: UserAnswer[];
  questions: Question[];
  levelStats: {
    nhan_biet: { total: number; correct: number };
    thong_hieu: { total: number; correct: number };
    van_dung: { total: number; correct: number };
  };
  categoryStats: Record<QuestionCategory, { total: number; correct: number }>;
}
