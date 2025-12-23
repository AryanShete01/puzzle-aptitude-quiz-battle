
import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BattleRoom } from '../types';

interface LeaderboardProps {
    battle: BattleRoom;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ battle }) => {
    
    const rankedPlayers = useMemo(() => {
        return battle.players
          .map(player => {
            const stats = battle.playerStats[player.uid];
            const accuracy = stats.totalAnswers > 0 ? (stats.correctAnswers / stats.totalAnswers) * 100 : 0;
            const avgTime = stats.correctAnswers > 0 ? stats.totalTime / stats.correctAnswers : 0;
            return { ...player, ...stats, accuracy, avgTime };
          })
          .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
            return a.avgTime - b.avgTime;
          });
      }, [battle.players, battle.playerStats]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-light-surface dark:bg-dark-surface rounded-2xl shadow-xl w-full border border-gray-200 dark:border-gray-700"
        >
            <h3 className="text-2xl font-bold mb-4 text-center">Leaderboard</h3>
            <div className="space-y-3">
                <AnimatePresence>
                    {rankedPlayers.map((player, index) => (
                        <motion.div
                            layoutId={player.uid}
                            key={player.uid}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            className={`p-3 rounded-lg flex justify-between items-center ${index === 0 ? 'bg-accent/20 border-2 border-accent' : 'bg-light-bg dark:bg-dark-bg'}`}
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-xl font-bold w-6 text-center">{index + 1}</span>
                                <span className="font-semibold truncate">{player.displayName || player.email}</span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
                                <span className="font-bold text-lg text-light-text dark:text-dark-text">{player.score}</span>
                                <span>{player.accuracy.toFixed(0)}%</span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

export default Leaderboard;
