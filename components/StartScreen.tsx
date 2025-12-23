
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface StartScreenProps {
  onStart: (topic: string) => void;
}

const topics = ["Logic Puzzles", "Verbal Reasoning", "Numerical Reasoning", "Abstract Reasoning"];

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
    const [selectedTopic, setSelectedTopic] = useState(topics[0]);

    const handleStart = () => {
        if(selectedTopic) {
            onStart(selectedTopic);
        }
    }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="text-center p-8 bg-light-surface dark:bg-dark-surface rounded-2xl shadow-xl flex flex-col items-center border border-gray-200 dark:border-gray-700"
    >
      <h2 className="text-4xl font-bold mb-4">Welcome to the Battle!</h2>
      <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-8 max-w-md">
        Choose a category and test your wits against AI-generated puzzles. Are you ready?
      </p>

      <div className="mb-8 w-full max-w-sm">
        <label htmlFor="topic-select" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">Select a Category</label>
        <select
            id="topic-select"
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-gray-600 text-light-text dark:text-dark-text text-lg rounded-lg focus:ring-accent focus:border-accent block w-full p-3"
        >
            {topics.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
            ))}
        </select>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleStart}
        className="bg-accent hover:bg-blue-500 text-white font-bold py-3 px-8 text-xl rounded-full transition-all duration-300 shadow-lg"
      >
        Start Quiz
      </motion.button>
    </motion.div>
  );
};

export default StartScreen;
   