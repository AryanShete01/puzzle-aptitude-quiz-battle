
import React from 'react';
import { motion } from 'framer-motion';
import FeatureCard from '../ui/FeatureCard';

const features = [
  { icon: '⚔️', title: 'Live Battles', description: 'Compete against friends or rivals in real-time quiz showdowns.' },
  { icon: '🧩', title: 'Puzzle-Based Quizzes', description: 'Solve unique, AI-generated puzzles that test your logic and creativity.' },
  { icon: '🏆', title: 'Real-time Leaderboard', description: 'Climb the ranks and prove your skills on a global leaderboard.' },
  { icon: '🎓', title: 'Placement Aptitude', description: 'Sharpen your skills for job interviews with tailored aptitude challenges.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const FeaturesSection: React.FC = () => {
  return (
    <section className="w-full py-20 px-4 bg-light-surface dark:bg-dark-surface">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why QuizBattle?</h2>
        <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-12 max-w-3xl mx-auto">
          We go beyond simple trivia. Our platform uses cutting-edge AI to create endless, engaging challenges for fun, practice, and competition.
        </p>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} icon={feature.icon} title={feature.title} description={feature.description} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
    