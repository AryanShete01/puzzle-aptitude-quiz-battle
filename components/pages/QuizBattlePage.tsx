import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { battleService } from '../../services/battleService';
import { BattleRoom } from '../../types';
import LoadingSpinner from '../LoadingSpinner';
import QuizScreen from '../QuizScreen';
import EndScreen from '../EndScreen';
import Leaderboard from '../Leaderboard';

interface QuizBattlePageProps {
    roomId: string;
}

const QuizBattlePage: React.FC<QuizBattlePageProps> = ({ roomId }) => {
    const [battle, setBattle] = useState<BattleRoom | null>(null);
    const [error, setError] = useState('');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const { user } = useAuth();

    useEffect(() => {
        if (!roomId) return;
        
        const unsubscribe = battleService.getBattleStream(roomId.toUpperCase(), (room) => {
            if (room) {
                 if (room.status === 'in-progress' && room.questions) {
                    setBattle(room);
                } else if(room.status === 'waiting') {
                    window.location.hash = `#lobby/${roomId.toUpperCase()}`;
                } else if (room.status === 'completed' || (room.status === 'in-progress' && !room.questions)) {
                    // Game is over, show results
                    setBattle(room);
                }
            } else {
                setError('Battle room not found.');
            }
        });

        return () => unsubscribe();
    }, [roomId, user]);

    useEffect(() => {
        // Effect to end the game for everyone when the last question is passed
        if (battle?.questions && currentQuestionIndex >= battle.questions.length) {
            if(user?.uid === battle.hostId) { // Only the host should trigger completion
                 battleService.completeBattle(battle.roomId);
            }
        }
    }, [currentQuestionIndex, battle, user]);

    const handleAnswer = (answerIndex: number, timeTaken: number) => {
        if (battle?.questions && user) {
            let pointsGained = 0;
            const isCorrect = answerIndex === battle.questions[currentQuestionIndex].correctAnswerIndex;

            if (isCorrect) {
                pointsGained = 10; // Base score
                if (timeTaken <= 5) {
                    pointsGained += 5; // Speed bonus
                }
            }
            
            battleService.recordAnswer(roomId, user.uid, pointsGained, isCorrect, timeTaken);

            // Client-side progression
            setTimeout(() => {
                setCurrentQuestionIndex(prev => prev + 1);
            }, 500);
        }
    };
    
    const handleRestart = () => {
        window.location.hash = '#dashboard';
    };

    if (error) {
        return <div className="text-center py-12 text-red-500">{error} <a href="#dashboard" className="underline">Go to Dashboard</a></div>;
    }

    if (!battle || (battle.status === 'in-progress' && !battle.questions)) {
        return <LoadingSpinner text="Loading battle..." />;
    }

    const isQuizFinished = battle.status === 'completed' || (battle.questions && currentQuestionIndex >= battle.questions.length);

    return (
        <div className="w-full max-w-7xl mx-auto py-8 px-4">
            <AnimatePresence mode="wait">
                {isQuizFinished ? (
                    <EndScreen 
                        key="end-screen"
                        battle={battle}
                        onRestart={handleRestart} 
                    />
                ) : (
                    <motion.div 
                        key="quiz-view"
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
                    >
                         <div className="lg:col-span-2">
                             <QuizScreen
                                key={currentQuestionIndex}
                                question={battle.questions![currentQuestionIndex]}
                                onAnswer={handleAnswer}
                                questionNumber={currentQuestionIndex + 1}
                                totalQuestions={battle.questions!.length}
                            />
                         </div>
                         <div className="w-full lg:sticky lg:top-24">
                            <Leaderboard battle={battle} />
                         </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default QuizBattlePage;
