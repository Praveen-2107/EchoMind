import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type EmotionType =
    | 'happy'
    | 'sad'
    | 'calm'
    | 'angry'
    | 'anxious'
    | 'lonely'
    | 'hopeful'
    | 'mixed';

export interface JournalEntry {
    id: string;
    userId: string;
    text: string;
    detectedEmotion: EmotionType;
    moodScore: number; // 1-10
    reflection: string;
    musicMood: string;
    date: Date;
    playlist?: {
        name: string;
        tracks: string[];
    };
}

export interface WeeklyReport {
    userId: string;
    startDate: Date;
    endDate: Date;
    summary: string;
    stats: {
        dominantEmotion: EmotionType;
        averageMoodScore: number;
        totalEntries: number;
        emotionDistribution: Record<EmotionType, number>;
        streak: number;
    };
}

export interface User {
    id: string;
    name: string;
    email: string;
    currentEmotion?: EmotionType;
}

interface AppState {
    user: User | null;
    currentEntry: Partial<JournalEntry> | null;
    entries: JournalEntry[];
    weeklyReports: WeeklyReport[];
    isAuthenticated: boolean;

    // Actions
    setUser: (user: User | null) => void;
    setCurrentEntry: (entry: Partial<JournalEntry> | null) => void;
    addEntry: (entry: JournalEntry) => void;
    updateEntry: (id: string, updates: Partial<JournalEntry>) => void;
    deleteEntry: (id: string) => void;
    setEntries: (entries: JournalEntry[]) => void;
    addWeeklyReport: (report: WeeklyReport) => void;
    login: (user: User) => void;
    logout: () => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            user: null,
            currentEntry: null,
            entries: [],
            weeklyReports: [],
            isAuthenticated: false,

            setUser: (user) => set({ user }),

            setCurrentEntry: (entry) => set({ currentEntry: entry }),

            addEntry: (entry) => set((state) => ({
                entries: [entry, ...state.entries],
                currentEntry: null,
            })),

            updateEntry: (id, updates) => set((state) => ({
                entries: state.entries.map((entry) =>
                    entry.id === id ? { ...entry, ...updates } : entry
                ),
            })),

            deleteEntry: (id) => set((state) => ({
                entries: state.entries.filter((entry) => entry.id !== id),
            })),

            setEntries: (entries) => set({ entries }),

            addWeeklyReport: (report) => set((state) => ({
                weeklyReports: [report, ...state.weeklyReports],
            })),

            login: (user) => set({ user, isAuthenticated: true }),

            logout: () => set({ user: null, isAuthenticated: false, entries: [], currentEntry: null }),
        }),
        {
            name: 'echomind-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);

