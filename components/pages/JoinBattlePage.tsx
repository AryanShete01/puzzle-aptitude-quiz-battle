
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { battleService } from '../../services/battleService';

const JoinBattlePage: React.FC = () => {
    const [roomCode, setRoomCode] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const handleJoinBattle = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            setError('You must be logged in to join a battle.');
            return;
        }
        if (!roomCode.trim()) {
            setError('Please enter a room code.');
            return;
        }
        setError('');
        setLoading(true);

        try {
            await battleService.joinBattle(roomCode.toUpperCase(), {
                uid: user.uid,
                displayName: user.displayName,
                email: user.email,
            });
            window.location.hash = `#lobby/${roomCode.toUpperCase()}`;
        } catch (err: any) {
            setError(err.message || 'Failed to join battle room.');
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
                    <h2 className="text-3xl font-bold">Join a Battle</h2>
                    <p className="mt-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">Enter the room code from your friend to join.</p>
                </div>
                <form className="space-y-6" onSubmit={handleJoinBattle}>
                    <input 
                        type="text" 
                        placeholder="Enter Room Code" 
                        value={roomCode} 
                        onChange={e => setRoomCode(e.target.value)} 
                        className="w-full text-center tracking-widest uppercase px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-accent"
                        aria-label="Room Code"
                        aria-invalid={!!error}
                    />
                    {error && <p className="text-sm text-red-500 text-center" role="alert" aria-live="polite">{error}</p>}
                    <button type="submit" disabled={loading} className="w-full py-2 px-4 bg-accent text-white font-semibold rounded-md hover:bg-blue-500 disabled:opacity-50 transition-colors" aria-busy={loading}>
                        {loading ? 'Joining...' : 'Join Battle'}
                    </button>
                </form>
                <p className="text-center text-sm">
                    <a href="#dashboard" className="font-medium text-accent hover:underline">Back to Dashboard</a>
                </p>
            </motion.div>
        </div>
    );
};

export default JoinBattlePage;
