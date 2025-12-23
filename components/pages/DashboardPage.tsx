
import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const DashboardPage: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="flex items-center justify-center py-12 px-4">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl p-8 text-center bg-light-surface dark:bg-dark-surface rounded-xl shadow-lg"
            >
                <h2 className="text-3xl font-bold">Welcome to your Dashboard!</h2>
                <p className="mt-4 text-lg text-light-text-secondary dark:text-dark-text-secondary">
                    Hello, {user?.displayName || user?.email}!
                </p>
                <p className="mt-2">This is your protected space. Start a new battle or join an existing one.</p>
                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                     <motion.a
                        href="#create-battle"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-accent text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-transform inline-block"
                    >
                        Create a Battle
                    </motion.a>
                    <motion.a
                        href="#join-battle"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-light-bg dark:bg-dark-bg font-semibold px-8 py-3 rounded-full shadow-lg transition-transform inline-block"
                    >
                        Join a Battle
                    </motion.a>
                </div>
            </motion.div>
        </div>
    );
};

export default DashboardPage;
