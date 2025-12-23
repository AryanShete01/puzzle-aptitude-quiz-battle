
import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { title: 'Create an Account', description: 'Sign up for free to save your progress and join the community.' },
  { title: 'Choose Your Arena', description: 'Select from live battles, solo practice, or themed aptitude tests.' },
  { title: 'Start the Battle', description: 'The AI generates a unique quiz. Answer quickly and accurately to score points.' },
  { title: 'Claim Victory', description: 'Review your results, learn from explanations, and check your new leaderboard rank.' },
];

const stepVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  },
};

const HowItWorksSection: React.FC = () => {
  return (
    <section className="w-full py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Get Started in 4 Easy Steps</h2>
        <div className="flex flex-col gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex items-center text-left gap-6 md:gap-8"
              variants={stepVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-accent bg-accent/10 rounded-full flex-shrink-0 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
                {index + 1}
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-semibold mb-2">{step.title}</h3>
                <p className="text-light-text-secondary dark:text-dark-text-secondary">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
    