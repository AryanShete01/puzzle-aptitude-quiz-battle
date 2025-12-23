
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, animate, useMotionValue, useTransform } from 'framer-motion';
import { QuizQuestion } from '../types';

const DURATION = 20; // 20-second timer

interface QuizScreenProps {
  question: QuizQuestion;
  onAnswer: (answerIndex: number, timeTaken?: number) => void;
  questionNumber: number;
  totalQuestions: number;
  isPracticeMode?: boolean;
}

const ProgressBar: React.FC<{ value: number; max: number }> = ({ value, max }) => {
  const progress = (value / max) * 100;
  return (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-4">
      <motion.div
        className="bg-accent h-2.5 rounded-full"
        initial={{ width: `${((value - 1) / max) * 100}%` }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      />
    </div>
  );
};

const Timer: React.FC<{ isPaused: boolean; onComplete: () => void }> = ({ isPaused, onComplete }) => {
    const count = useMotionValue(DURATION);
    const rounded = useTransform(count, latest => Math.ceil(latest));
    const controls = useRef<any>(null);

    useEffect(() => {
        controls.current = animate(count, 0, {
            duration: DURATION,
            ease: "linear",
            onComplete,
        });
        
        return () => controls.current?.stop();
    }, []);

    useEffect(() => {
        if(isPaused) {
            controls.current?.pause();
        } else {
            controls.current?.play();
        }
    }, [isPaused]);

    return (
        <div className="relative w-20 h-20">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <circle className="stroke-current text-gray-200 dark:text-gray-700" strokeWidth="10" cx="50" cy="50" r="40" fill="transparent" />
                <motion.circle 
                    className="stroke-current text-accent" 
                    strokeWidth="10" 
                    cx="50" cy="50" r="40" fill="transparent" 
                    strokeLinecap="round"
                    pathLength="1"
                    strokeDasharray="1"
                    initial={{strokeDashoffset: 0}}
                    animate={{strokeDashoffset: 1}}
                    transition={{duration: DURATION, ease: 'linear'}}
                />
            </svg>
            <motion.div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">{rounded}</motion.div>
        </div>
    );
}


const QuizScreen: React.FC<QuizScreenProps> = ({ question, onAnswer, questionNumber, totalQuestions, isPracticeMode = false }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const startTime = useRef(Date.now());

  const handleAnswerSelection = (index: number) => {
    if (showExplanation) return;
    
    setSelectedAnswer(index);
    setShowExplanation(true);
    
    const timeTaken = (Date.now() - startTime.current) / 1000;
    
    // In practice mode, we might move to the next question manually
    if (!isPracticeMode) {
        setTimeout(() => {
            onAnswer(index, timeTaken);
        }, 2500); // Wait for explanation to be visible
    } else {
        onAnswer(index); // No time taken needed
    }
  };
  
  const handleTimeout = () => {
      if (isPracticeMode || showExplanation) return; // No timeout in practice mode
      setShowExplanation(true);
      setTimeout(() => {
        onAnswer(-1, DURATION); // -1 indicates timeout
      }, 2500);
  }
  
  const handleNextQuestion = () => {
    // This is only for practice mode
    if (isPracticeMode && selectedAnswer !== null) {
      onAnswer(selectedAnswer);
    }
  };

  const getOptionClasses = (index: number) => {
    const base = 'border-gray-300 dark:border-gray-600';
    const hover = 'hover:bg-gray-100 dark:hover:bg-gray-800';
    
    if (!showExplanation) {
      return selectedAnswer === index 
        ? 'bg-blue-600 border-blue-400 text-white' 
        : `${base} ${hover}`;
    }
    if (index === question.correctAnswerIndex) {
      return 'bg-green-600 border-green-500 text-white';
    }
    if (index === selectedAnswer && index !== question.correctAnswerIndex) {
      return 'bg-red-600 border-red-500 text-white';
    }
    return `bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 opacity-70`;
  };

  return (
    <motion.div
        key={questionNumber}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="p-6 md:p-8 bg-light-surface dark:bg-dark-surface rounded-2xl shadow-xl w-full border border-gray-200 dark:border-gray-700"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
            <p className="text-lg font-semibold text-accent mb-2">Question {questionNumber} of {totalQuestions}</p>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight">{question.questionText}</h2>
        </div>
        {!isPracticeMode && <Timer isPaused={showExplanation} onComplete={handleTimeout} />}
      </div>
      <ProgressBar value={questionNumber} max={totalQuestions} />
      <div className="space-y-4">
        {question.options.map((option, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: showExplanation ? 1 : 1.02 }}
            whileTap={{ scale: showExplanation ? 1 : 0.98 }}
            onClick={() => handleAnswerSelection(index)}
            disabled={showExplanation}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 text-lg ${getOptionClasses(index)}`}
          >
            {option}
          </motion.button>
        ))}
      </div>
       <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 p-4 bg-gray-100 dark:bg-gray-800/50 rounded-lg"
          >
            <h3 className="font-bold text-lg mb-2">Explanation:</h3>
            <p className="text-light-text-secondary dark:text-dark-text-secondary">{question.explanation}</p>
            {isPracticeMode && (
                <div className="mt-4 text-right">
                    <button onClick={handleNextQuestion} className="bg-accent text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-500">
                        Next
                    </button>
                </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default QuizScreen;
