
// This file is for shared TypeScript types.

export interface QuizQuestion {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export type BattleCategory = "Logical Reasoning" | "Quantitative Aptitude" | "Puzzles";
export type BattleMode = "1v1" | "group";
export type BattleStatus = "waiting" | "in-progress" | "completed";

export interface Player {
    uid: string;
    displayName: string | null;
    email: string | null;
}

export interface PlayerStats {
    score: number;
    correctAnswers: number;
    totalAnswers: number;
    totalTime: number; // Sum of time taken for correct answers
}

export interface BattleRoom {
    roomId: string;
    category: BattleCategory;
    mode: BattleMode;
    maxPlayers: number;
    hostId: string;
    players: Player[];
    status: BattleStatus;
    createdAt: Date;
    questions?: QuizQuestion[];
    playerStats: { [playerId: string]: PlayerStats };
}

export interface PracticeSession {
    sessionId: string;
    userId: string;
    category: BattleCategory;
    questions: QuizQuestion[];
    isCompleted: boolean;
    score: number;
    correctAnswers: number;
    totalQuestions: number;
    completedAt?: Date;
}
