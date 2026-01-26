'use client';

import { motion } from 'framer-motion';
import { JournalEntry } from '@/store/useAppStore';
import { getEmotionColor, getEmotionEmoji, formatDate, formatTime } from '@/utils/helpers';
import GlassCard from './GlassCard';
import { Calendar, Clock } from 'lucide-react';

interface JournalCardProps {
    entry: JournalEntry;
    onClick?: () => void;
}

export default function JournalCard({ entry, onClick }: JournalCardProps) {
    const emotionColor = getEmotionColor(entry.detectedEmotion);
    const emoji = getEmotionEmoji(entry.detectedEmotion);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            onClick={onClick}
            className="cursor-pointer"
        >
            <GlassCard glow glowColor={emotionColor}>
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                            style={{
                                background: `${emotionColor}20`,
                                border: `2px solid ${emotionColor}40`,
                            }}
                        >
                            {emoji}
                        </div>
                        <div>
                            <h3
                                className="font-semibold capitalize"
                                style={{ color: emotionColor }}
                            >
                                {entry.detectedEmotion}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                                <Calendar className="w-3 h-3" />
                                <span>{formatDate(entry.date)}</span>
                                <Clock className="w-3 h-3 ml-2" />
                                <span>{formatTime(entry.date)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Mood Score */}
                    <div className="text-right">
                        <div className="text-2xl font-bold text-white">
                            {entry.moodScore}
                        </div>
                        <div className="text-xs text-gray-400">mood</div>
                    </div>
                </div>

                {/* Entry Text */}
                <p className="text-gray-300 text-sm line-clamp-3 mb-4">
                    {entry.text}
                </p>

                {/* Reflection Preview */}
                <div
                    className="p-3 rounded-lg text-xs text-gray-400 italic border-l-2"
                    style={{
                        background: `${emotionColor}10`,
                        borderColor: emotionColor,
                    }}
                >
                    "{entry.reflection.substring(0, 100)}..."
                </div>

                {/* Music Mood */}
                <div className="mt-4 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                        🎵
                    </div>
                    <span className="text-xs text-gray-400">{entry.musicMood}</span>
                </div>
            </GlassCard>
        </motion.div>
    );
}
