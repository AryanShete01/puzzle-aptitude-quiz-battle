
import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
    text?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ text }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center space-y-4 p-8"
    >
      <motion.div
        className="w-16 h-16 border-4 border-t-4 border-gray-200 dark:border-gray-600 border-t-accent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      ></motion.div>
      {text && <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary">{text}</p>}
    </motion.div>
  );
};

export default LoadingSpinner;
