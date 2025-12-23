
import React from 'react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  },
};

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <motion.div
      variants={cardVariants}
      className="bg-light-bg dark:bg-dark-bg p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-xl hover:border-accent/50 transition-all duration-300"
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-light-text-secondary dark:text-dark-text-secondary">{description}</p>
    </motion.div>
  );
};

export default FeatureCard;
    