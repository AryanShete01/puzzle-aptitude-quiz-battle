import { BattleCategory, BattleMode, BattleRoom, Player, PlayerStats } from '../types';
import { geminiService } from './geminiService';

// --- MOCKED FIRESTORE DATABASE ---
const mockBattles: Map<string, BattleRoom> = new Map();
const listeners: Map<string, ((room: BattleRoom | null) => void)[]> = new Map();

const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
};

const notifyListeners = (roomId: string) => {
    const room = mockBattles.get(roomId) || null;
    const roomListeners = listeners.get(roomId);
    if (roomListeners) {
        roomListeners.forEach(callback => callback(room));
    }
};

const initialPlayerStats: PlayerStats = {
    score: 0,
    correctAnswers: 0,
    totalAnswers: 0,
    totalTime: 0,
};

// --- BATTLE SERVICE API ---

export const battleService = {
    async createBattle(options: { category: BattleCategory; mode: BattleMode; host: Player }): Promise<string> {
        if (!options.host) {
            throw new Error("A host user must be provided to create a battle.");
        }

        const roomId = generateRoomCode();
        const newBattle: BattleRoom = {
            roomId,
            category: options.category,
            mode: options.mode,
            maxPlayers: options.mode === '1v1' ? 2 : 10,
            hostId: options.host.uid,
            players: [options.host],
            status: 'waiting',
            createdAt: new Date(),
            playerStats: { [options.host.uid]: { ...initialPlayerStats } },
        };

        await new Promise(res => setTimeout(res, 500));
        mockBattles.set(roomId, newBattle);
        return roomId;
    },

    async joinBattle(roomId: string, user: Player): Promise<BattleRoom> {
        if (!user) {
            throw new Error("You must be logged in to join a battle.");
        }

        await new Promise(res => setTimeout(res, 500));
        const room = mockBattles.get(roomId);

        if (!room) throw new Error("Battle room not found.");
        if (room.status !== 'waiting') throw new Error("This battle is not open for joining.");
        if (room.players.length >= room.maxPlayers) throw new Error("This battle room is full.");
        
        if (!room.players.some(p => p.uid === user.uid)) {
            room.players.push(user);
            room.playerStats[user.uid] = { ...initialPlayerStats };
        }

        mockBattles.set(roomId, room);
        
        notifyListeners(roomId);
        return room;
    },

    async startBattle(roomId: string) {
        const room = mockBattles.get(roomId);
        if (!room) throw new Error("Battle room not found.");
        if (room.status !== 'waiting') throw new Error("Battle has already started.");

        const questions = await geminiService.generateQuizQuestions(room.category);
        room.questions = questions;
        room.status = 'in-progress';
        
        mockBattles.set(roomId, room);
        notifyListeners(roomId);
    },

    async recordAnswer(roomId: string, playerId: string, points: number, isCorrect: boolean, timeTaken: number) {
        const room = mockBattles.get(roomId);
        if (!room || !room.playerStats[playerId]) return;
        
        const stats = room.playerStats[playerId];
        stats.score += points;
        stats.totalAnswers += 1;
        if (isCorrect) {
            stats.correctAnswers += 1;
            stats.totalTime += timeTaken;
        }
        
        mockBattles.set(roomId, room);
        notifyListeners(roomId);
    },

    async completeBattle(roomId: string) {
        const room = mockBattles.get(roomId);
        if (!room) return;
        room.status = 'completed';
        mockBattles.set(roomId, room);
        notifyListeners(roomId);
    },

    getBattleStream(roomId: string, callback: (room: BattleRoom | null) => void): () => void {
        const roomListeners = listeners.get(roomId) || [];
        roomListeners.push(callback);
        listeners.set(roomId, roomListeners);

        callback(mockBattles.get(roomId) || null);

        return () => {
            const currentListeners = listeners.get(roomId) || [];
            listeners.set(roomId, currentListeners.filter(cb => cb !== callback));
        };
    }
};
