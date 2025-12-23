
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { battleService } from '../../services/battleService';
import { BattleCategory, BattleMode } from '../../types';

const CreateBattlePage: React.FC = () => {
    const [category, setCategory] = useState<BattleCategory>('Logical Reasoning');
    const [mode, setMode] = useState<BattleMode>('1v1');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const handleCreateBattle = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            setError('You must be logged in to create a battle.');
            return;
        }
        setError('');
        setLoading(true);

        try {
            const roomId = await battleService.createBattle({
                category,
                mode,
                host: {
                    uid: user.uid,
                    displayName: user.displayName,
                    email: user.email,
                }
            });
            window.location.hash = `#lobby/${roomId}`;
        } catch (err: any) {
            setError(err.message || 'Failed to create battle room.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center py-12 px-4">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md p-8 space-y-8 bg-light-surface dark:bg-dark-surface rounded-xl shadow-lg"
            >
                <div className="text-center">
                    <h2 className="text-3xl font-bold">Create a New Battle</h2>
                    <p className="mt-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">Configure your quiz and invite your friends.</p>
                </div>
                <form className="space-y-6" onSubmit={handleCreateBattle}>
                    <div>
                        <label htmlFor="category-select" className="block text-sm font-medium mb-2">Category</label>
                        <select id="category-select" value={category} onChange={e => setCategory(e.target.value as BattleCategory)} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-accent">
                            <option>Logical Reasoning</option>
                            <option>Quantitative Aptitude</option>
                            <option>Puzzles</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Mode</label>
                        <div className="grid grid-cols-2 gap-4">
                           <button type="button" onClick={() => setMode('1v1')} className={`p-4 rounded-md border-2 ${mode === '1v1' ? 'border-accent bg-accent/10' : 'border-gray-300 dark:border-gray-600'}`}>1 vs 1</button>
                           <button type="button" onClick={() => setMode('group')} className={`p-4 rounded-md border-2 ${mode === 'group' ? 'border-accent bg-accent/10' : 'border-gray-300 dark:border-gray-600'}`}>Group (2-10)</button>
                        </div>
                    </div>
                    {error && <p className="text-sm text-red-500" role="alert" aria-live="polite">{error}</p>}
                    <button type="submit" disabled={loading} className="w-full py-2 px-4 bg-accent text-white font-semibold rounded-md hover:bg-blue-500 disabled:opacity-50 transition-colors" aria-busy={loading}>
                        {loading ? 'Creating...' : 'Create Battle'}
                    </button>
                </form>
                 <p className="text-center text-sm">
                    <a href="#dashboard" className="font-medium text-accent hover:underline">Back to Dashboard</a>
                </p>
            </motion.div>
        </div>
    );
};

export default CreateBattlePage;
