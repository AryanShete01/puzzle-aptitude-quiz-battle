
import React from 'react';
import { motion } from 'framer-motion';
import AnimatedHeadline from '../ui/AnimatedHeadline';

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-[90vh] flex items-center justify-center text-center overflow-hidden px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 to-dark-bg -z-10" />
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent/20 rounded-full filter blur-2xl animate-blob" />
        <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-purple-500/20 rounded-full filter blur-2xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/3 w-32 h-32 bg-sky-500/20 rounded-full filter blur-2xl animate-blob animation-delay-4000" />
      </motion.div>

      <motion.div
        className="z-10 flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <AnimatedHeadline />
        <p className="mt-4 max-w-2xl text-lg text-light-text-secondary dark:text-dark-text-secondary">
          Challenge your mind with AI-powered puzzles and compete in real-time aptitude battles.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-accent text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-transform"
          >
            Create a Battle
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-light-surface dark:bg-dark-surface font-semibold px-8 py-3 rounded-full shadow-lg transition-transform"
          >
            Join a Battle
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
    