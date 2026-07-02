export interface User {
  id: string;
  name: string;
  email: string;
  photoURL?: string;
  progress: number;
  completedModules: string[];
  correctQuizAnswers: Record<string, number>;
  certificateURL?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  cover?: string;
  objective: string;
  content: string;
  videoURL?: string;
  pdfURL?: string;
  images?: string[];
  quiz?: Quiz;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Quiz {
  id: string;
  moduleId: string;
  questions: Question[];
  passingScore: number; // Geralmente 70
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number; // Índice da resposta correta
  explanation?: string;
}

export interface Certificate {
  id: string;
  userId: string;
  userName: string;
  completedAt: Date;
  certificateURL: string;
  certificateNumber: string;
}

export interface UserProgress {
  userId: string;
  moduleId: string;
  completed: boolean;
  quizScore?: number;
  lastAccessedAt: Date;
  completedAt?: Date;
}
