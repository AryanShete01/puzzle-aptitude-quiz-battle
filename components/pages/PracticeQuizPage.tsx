
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { practiceService } from '../../services/practiceService';
import { PracticeSession } from '../../types';
import LoadingSpinner from '../LoadingSpinner';
import QuizScreen from '../QuizScreen';

interface PracticeQuizPageProps {
    sessionId: string;
}

const PracticeQuizPage: React.FC<PracticeQuizPageProps> = ({ sessionId }) => {
    const [session, setSession] = useState<PracticeSession | null>(null);
    const [error, setError] = useState('');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [correctAnswers, setCorrectAnswers] = useState(0);
    const { user } = useAuth();

    useEffect(() => {
        if (!sessionId) {
            setError('No session ID provided.');
            return;
        }
        practiceService.getSession(sessionId).then(data => {
            if (data) {
                setSession(data);
            } else {
                setError('Practice session not found.');
            }
        });
    }, [sessionId]);

    const handleAnswer = (answerIndex: number) => {
        if (session?.questions) {
            const isCorrect = answerIndex === session.questions[currentQuestionIndex].correctAnswerIndex;
            if (isCorrect) {
                setScore(prev => prev + 10);
                setCorrectAnswers(prev => prev + 1);
            }
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };
    
    // Save results when quiz is finished
    const isQuizFinished = session ? currentQuestionIndex >= session.questions.length : false;
    useEffect(() => {
        if (isQuizFinished) {
            practiceService.savePracticeResult(sessionId, score, correctAnswers);
        }
    }, [isQuizFinished, sessionId, score, correctAnswers]);

    if (error) {
        return <div className="text-center py-12 text-red-500">{error} <a href="#practice" className="underline">Go to Practice Arena</a></div>;
    }

    if (!session) {
        return <LoadingSpinner text="Loading practice session..." />;
    }

    return (
        <div className="w-full max-w-3xl mx-auto py-8 px-4">
            <AnimatePresence mode="wait">
                {isQuizFinished ? (
                    <motion.div
                        key="practice-results"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center p-8 bg-light-surface dark:bg-dark-surface rounded-xl shadow-lg"
                    >
                        <h2 className="text-3xl font-bold mb-4">Practice Complete!</h2>
                        <p className="text-xl mb-2">Your Score: <span className="font-bold text-accent">{score}</span></p>
                        <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-8">
                            You answered {correctAnswers} out of {session.totalQuestions} questions correctly.
                        </p>
                        <a href="#practice" className="bg-accent text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-500">
                            Back to Practice Arena
                        </a>
                    </motion.div>
                ) : (
                    <QuizScreen
                        key={currentQuestionIndex}
                        question={session.questions[currentQuestionIndex]}
                        onAnswer={handleAnswer}
                        questionNumber={currentQuestionIndex + 1}
                        totalQuestions={session.questions.length}
                        isPracticeMode={true}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default PracticeQuizPage;
