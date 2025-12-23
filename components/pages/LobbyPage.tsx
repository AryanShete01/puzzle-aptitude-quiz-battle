
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { battleService } from '../../services/battleService';
import { BattleRoom } from '../../types';
import LoadingSpinner from '../LoadingSpinner';

interface LobbyPageProps {
    roomId: string;
}

const LobbyPage: React.FC<LobbyPageProps> = ({ roomId }) => {
    const [battle, setBattle] = useState<BattleRoom | null>(null);
    const [error, setError] = useState('');
    const [isStarting, setIsStarting] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        if (!roomId) return;

        const unsubscribe = battleService.getBattleStream(roomId.toUpperCase(), (room) => {
            if (room) {
                setBattle(room);
                setError('');
                // If status changes to in-progress, navigate everyone
                if (room.status === 'in-progress') {
                    window.location.hash = `#battle/${room.roomId}`;
                }
            } else {
                setError('This battle room does not exist or has been closed.');
            }
        });

        return () => unsubscribe();
    }, [roomId]);

    const handleStartBattle = async () => {
        if (!isHost) return;
        setIsStarting(true);
        try {
            await battleService.startBattle(battle!.roomId);
            // Navigation is handled by the useEffect listener
        } catch (err: any) {
            setError(err.message || "Failed to start the battle.");
            setIsStarting(false);
        }
    };
    
    if (error) {
        return <div className="text-center py-12 text-red-500">{error} <a href="#dashboard" className="underline">Go to Dashboard</a></div>;
    }
    
    if (!battle) {
        return <LoadingSpinner text="Entering lobby..." />;
    }

    const isHost = user?.uid === battle.hostId;
    const canStart = isHost && battle.players.length >= 2;

    return (
        <div className="flex items-center justify-center py-12 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl p-8 bg-light-surface dark:bg-dark-surface rounded-xl shadow-lg"
            >
                <div className="text-center mb-8">
                    <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary">{battle.category} - {battle.mode === '1v1' ? '1 vs 1' : 'Group Battle'}</p>
                    <h2 className="text-4xl font-bold mt-2">Lobby</h2>
                    <p className="mt-4">Share this code with your friends to join:</p>
                    <div className="mt-2 text-3xl font-bold tracking-widest bg-light-bg dark:bg-dark-bg p-3 rounded-lg inline-block">{battle.roomId}</div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-4 text-center">Players ({battle.players.length}/{battle.maxPlayers})</h3>
                    <div className="space-y-3">
                        <AnimatePresence>
                        {battle.players.map((player, index) => (
                            <motion.div
                                key={player.uid}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className="flex items-center justify-between p-3 bg-light-bg dark:bg-dark-bg rounded-md"
                            >
                                <span className="font-medium">{player.displayName || player.email}</span>
                                {player.uid === battle.hostId && <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-1 rounded-full">HOST</span>}
                            </motion.div>
                        ))}
                        </AnimatePresence>
                    </div>
                </div>
                
                <div className="mt-8 text-center">
                    {isHost ? (
                         <button onClick={handleStartBattle} disabled={!canStart || isStarting} className="w-full py-3 px-4 bg-accent text-white font-semibold rounded-md hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                            {isStarting ? 'Generating Quiz...' : (canStart ? 'Start Battle' : 'Waiting for more players...')}
                        </button>
                    ) : (
                        <div className="flex items-center justify-center space-x-2 text-light-text-secondary dark:text-dark-text-secondary">
                           <LoadingSpinner text=""/>
                           <span>Waiting for the host to start the battle...</span>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default LobbyPage;
