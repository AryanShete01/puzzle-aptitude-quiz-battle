
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { practiceService } from '../../services/practiceService';
import { BattleCategory, PracticeSession } from '../../types';
import LoadingSpinner from '../LoadingSpinner';

const PracticePage: React.FC = () => {
    const [category, setCategory] = useState<BattleCategory>('Logical Reasoning');
    const [history, setHistory] = useState<PracticeSession[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isStarting, setIsStarting] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            practiceService.getPracticeHistory(user.uid).then(data => {
                setHistory(data);
                setIsLoading(false);
            });
        }
    }, [user]);

    const handleStartPractice = async () => {
        if (!user) return;
        setIsStarting(true);
        try {
            const session = await practiceService.startPractice(category, user.uid);
            window.location.hash = `#practice-quiz/${session.sessionId}`;
        } catch (error) {
            console.error("Failed to start practice session:", error);
            setIsStarting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-4xl font-bold text-center mb-8">Practice Arena</h1>
                
                <div className="p-8 bg-light-surface dark:bg-dark-surface rounded-xl shadow-lg mb-12">
                     <h2 className="text-2xl font-bold mb-4">Start a New Session</h2>
                     <div className="flex flex-col sm:flex-row gap-4 items-end">
                        <div className="flex-grow w-full">
                            <label className="block text-sm font-medium mb-2">Category</label>
                            <select value={category} onChange={e => setCategory(e.target.value as BattleCategory)} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-md bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-accent">
                                <option>Logical Reasoning</option>
                                <option>Quantitative Aptitude</option>
                                <option>Puzzles</option>
                            </select>
                        </div>
                        <button onClick={handleStartPractice} disabled={isStarting} className="w-full sm:w-auto py-3 px-6 bg-accent text-white font-semibold rounded-md hover:bg-blue-500 disabled:opacity-50 transition-colors">
                            {isStarting ? 'Loading...' : 'Start Practice'}
                        </button>
                     </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold mb-4">Practice History</h2>
                    {isLoading ? (
                        <LoadingSpinner text="Loading history..." />
                    ) : history.length === 0 ? (
                        <p className="text-center text-light-text-secondary dark:text-dark-text-secondary py-8">You haven't completed any practice sessions yet.</p>
                    ) : (
                        <div className="space-y-4">
                            {history.map((session) => (
                                <motion.div
                                    key={session.sessionId}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="p-4 bg-light-surface dark:bg-dark-surface rounded-lg shadow-md flex justify-between items-center"
                                >
                                    <div>
                                        <p className="font-bold">{session.category}</p>
                                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                            Completed on {new Date(session.completedAt!).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="font-bold text-lg">{session.score} pts</p>
                                        <p className="text-sm text-right">{session.correctAnswers}/{session.totalQuestions} correct</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default PracticePage;
