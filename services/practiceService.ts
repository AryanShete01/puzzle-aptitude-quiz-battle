
import { BattleCategory, PracticeSession, QuizQuestion } from '../types';
import { geminiService } from './geminiService';

// --- MOCKED DATABASE FOR PRACTICE SESSIONS ---
const mockPracticeSessions: Map<string, PracticeSession> = new Map();

const generateSessionId = () => {
    return `PRACTICE-${Math.random().toString(36).substring(2, 11)}`;
};

export const practiceService = {
    async startPractice(category: BattleCategory, userId: string): Promise<PracticeSession> {
        const questions = await geminiService.generateQuizQuestions(category);
        const sessionId = generateSessionId();
        
        const newSession: PracticeSession = {
            sessionId,
            userId,
            category,
            questions,
            isCompleted: false,
            score: 0,
            correctAnswers: 0,
            totalQuestions: questions.length,
        };

        mockPracticeSessions.set(sessionId, newSession);
        return newSession;
    },

    async getSession(sessionId: string): Promise<PracticeSession | null> {
        return mockPracticeSessions.get(sessionId) || null;
    },

    async savePracticeResult(sessionId: string, score: number, correctAnswers: number) {
        const session = mockPracticeSessions.get(sessionId);
        if (session) {
            session.score = score;
            session.correctAnswers = correctAnswers;
            session.isCompleted = true;
            session.completedAt = new Date();
            mockPracticeSessions.set(sessionId, session);
        }
    },

    async getPracticeHistory(userId: string): Promise<PracticeSession[]> {
        const allSessions = Array.from(mockPracticeSessions.values());
        return allSessions
            .filter(session => session.userId === userId && session.isCompleted)
            .sort((a, b) => b.completedAt!.getTime() - a.completedAt!.getTime());
    }
};
