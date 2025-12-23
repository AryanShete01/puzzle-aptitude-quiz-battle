
import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BattleRoom } from '../types';
import SolutionsModal from './SolutionsModal';

interface EndScreenProps {
  battle: BattleRoom;
  onRestart: () => void;
}

const EndScreen: React.FC<EndScreenProps> = ({ battle, onRestart }) => {
  const [showSolutions, setShowSolutions] = useState(false);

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
  }, [battle]);

  const winner = rankedPlayers[0];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center p-8 bg-light-surface dark:bg-dark-surface rounded-2xl shadow-xl w-full max-w-3xl border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-4xl font-bold mb-2">Battle Over!</h2>
        
        {winner && (
            <div className="my-6 p-6 bg-yellow-400/20 border-2 border-yellow-500 rounded-xl">
                <motion.div initial={{scale:0.5, opacity:0}} animate={{scale:1, opacity:1}} transition={{delay:0.2, type:'spring', stiffness:200}}>
                    <span className="text-3xl" role="img" aria-label="crown">👑</span>
                </motion.div>
                <h3 className="text-2xl font-bold text-yellow-800 dark:text-yellow-300">Winner</h3>
                <p className="text-3xl font-bold">{winner.displayName || winner.email}</p>
            </div>
        )}

        <h3 className="text-2xl font-semibold mb-4">Final Standings</h3>
        <div className="space-y-3 text-left">
            {rankedPlayers.map((player, index) => (
                <motion.div 
                    key={player.uid}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className={`p-4 rounded-lg flex justify-between items-center ${index === 0 ? 'bg-accent/10' : 'bg-light-bg dark:bg-dark-bg'}`}
                >
                    <div className="flex items-center">
                        <span className="text-xl font-bold w-8">{index + 1}</span>
                        <span className="font-semibold">{player.displayName || player.email}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                        <span className="font-bold text-lg">{player.score} pts</span>
                        <span>{player.accuracy.toFixed(0)}%</span>
                    </div>
                </motion.div>
            ))}
        </div>

        <div className="mt-8 flex gap-4 justify-center">
            <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={onRestart}
                className="bg-accent hover:bg-blue-500 text-white font-bold py-3 px-6 text-lg rounded-full shadow-lg"
            >
                Play Again
            </motion.button>
            <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => setShowSolutions(true)}
                className="bg-gray-200 dark:bg-gray-700 font-bold py-3 px-6 text-lg rounded-full shadow-lg"
            >
                View Solutions
            </motion.button>
        </div>
      </motion.div>
      <AnimatePresence>
        {showSolutions && battle.questions && (
            <SolutionsModal questions={battle.questions} onClose={() => setShowSolutions(false)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default EndScreen;
