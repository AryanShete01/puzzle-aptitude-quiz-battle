
import React from 'react';
import { motion } from 'framer-motion';
import { QuizQuestion } from '../types';

interface SolutionsModalProps {
  questions: QuizQuestion[];
  onClose: () => void;
}

const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

const modalVariants = {
    hidden: { y: "100vh", opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 150, damping: 20 } },
    exit: { y: "100vh", opacity: 0 },
};

const SolutionsModal: React.FC<SolutionsModalProps> = ({ questions, onClose }) => {
  return (
    <motion.div
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <motion.div
        variants={modalVariants}
        className="bg-light-surface dark:bg-dark-surface rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside modal
        role="dialog"
        aria-modal="true"
        aria-labelledby="solutions-title"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h2 id="solutions-title" className="text-2xl font-bold">Solutions</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" aria-label="Close solutions modal">&times;</button>
        </div>
        <div className="overflow-y-auto p-6 space-y-6">
          {questions.map((q, index) => (
            <div key={index}>
              <p className="font-semibold text-lg mb-2">Q{index + 1}: {q.questionText}</p>
              <div className="space-y-2">
                {q.options.map((option, optIndex) => (
                    <div key={optIndex} className={`p-2 rounded-md ${optIndex === q.correctAnswerIndex ? 'bg-green-500/20 text-green-800 dark:text-green-300' : 'bg-gray-100 dark:bg-gray-800'}`}>
                        {option}
                    </div>
                ))}
              </div>
              <p className="mt-3 text-sm text-light-text-secondary dark:text-dark-text-secondary"><span className="font-semibold">Explanation:</span> {q.explanation}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SolutionsModal;
