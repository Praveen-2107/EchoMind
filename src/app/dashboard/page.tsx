'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { detectEmotion, generateReflection, getMusicMood } from '@/utils/aiHelpers';
import { Sparkles, Send } from 'lucide-react';

export default function DashboardPage() {
    const { entries, addEntry, user } = useAppStore();
    const [text, setText] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const recentEntries = entries.slice(0, 3);

    const handleAnalyze = async () => {
        if (!text.trim()) return;

        setIsAnalyzing(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        const emotionData = detectEmotion(text);
        const reflection = generateReflection(text, emotionData.emotion);
        const musicMoodData = getMusicMood(emotionData.emotion);

        const newEntry = {
            id: `entry-${Date.now()}`,
            userId: user?.id || 'demo-user',
            text,
            detectedEmotion: emotionData.emotion,
            moodScore: emotionData.moodScore,
            reflection,
            musicMood: musicMoodData.mood,
            date: new Date(),
        };

        addEntry(newEntry);
        setIsAnalyzing(false);
        setText('');
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'white' }}>
                    Welcome back, {user?.name || 'Friend'} 👋
                </h1>
                <p style={{ fontSize: '1.25rem', color: '#9CA3AF' }}>
                    How are you feeling today?
                </p>
            </div>

            {/* Main Input Card */}
            <div style={{
                background: 'rgba(25, 28, 45, 0.6)',
                backdropFilter: 'blur(20px)',
                borderRadius: '2rem',
                padding: '3.5rem',
                marginBottom: '3rem',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
                textAlign: 'center',
            }}>
                <div style={{ marginBottom: '2.5rem' }}>
                    <div style={{
                        width: '10rem',
                        height: '10rem',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(59, 130, 246, 0.1))',
                        border: '2px solid rgba(168, 85, 247, 0.3)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 60px rgba(168, 85, 247, 0.2)',
                    }}>
                        <Sparkles style={{ width: '4rem', height: '4rem', color: '#A855F7' }} />
                    </div>
                </div>

                <div style={{ maxWidth: '45rem', margin: '0 auto' }}>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Write freely about how you're feeling..."
                        disabled={isAnalyzing}
                        style={{
                            width: '100%',
                            height: '12rem',
                            padding: '1.75rem',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '1.5rem',
                            color: 'white',
                            fontSize: '1.125rem',
                            resize: 'none',
                            marginBottom: '2rem',
                            fontFamily: 'inherit',
                            lineHeight: '1.6',
                            outline: 'none',
                        }}
                    />

                    <button
                        onClick={handleAnalyze}
                        disabled={!text.trim() || isAnalyzing}
                        style={{
                            padding: '1.25rem 3.5rem',
                            background: text.trim() && !isAnalyzing ? 'linear-gradient(135deg, #A855F7, #3B82F6)' : 'rgba(255,255,255,0.05)',
                            borderRadius: '1.25rem',
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '1.25rem',
                            border: 'none',
                            cursor: text.trim() && !isAnalyzing ? 'pointer' : 'not-allowed',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            boxShadow: text.trim() && !isAnalyzing ? '0 10px 30px rgba(168, 85, 247, 0.4)' : 'none',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        {isAnalyzing ? 'Analyzing Mood...' : 'Analyze My Mood'}
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '4rem' }}>
                {[
                    { label: 'Total Logs', value: entries.length, icon: '📝', color: '#A855F7' },
                    { label: 'Day Streak', value: Math.min(entries.length, 7), icon: '🔥', color: '#3B82F6' },
                    { label: 'Mood Avg', value: entries.length > 0 ? (entries.reduce((sum, e) => sum + e.moodScore, 0) / entries.length).toFixed(1) : '0.0', icon: '📊', color: '#EC4899' },
                ].map((stat) => (
                    <div key={stat.label} style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '1.5rem',
                        padding: '2rem',
                        border: '1px solid rgba(255,255,255,0.1)',
                        transition: 'transform 0.3s ease',
                    }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{stat.icon}</div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', tracking: '0.1em' }}>{stat.label}</h3>
                        <p style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white', margin: '0.5rem 0' }}>{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Recent Entries */}
            <div>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem', color: 'white' }}>Recent Journeys</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                    {recentEntries.map((entry) => {
                        const emotionColors: Record<string, string> = {
                            happy: '#FBBF24', sad: '#3B82F6', calm: '#10B981', angry: '#EF4444',
                            anxious: '#A855F7', lonely: '#6366F1', hopeful: '#F59E0B', mixed: '#8B5CF6'
                        };
                        const color = emotionColors[entry.detectedEmotion] || '#9CA3AF';
                        return (
                            <div key={entry.id} style={{
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '1.5rem',
                                padding: '2rem',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderLeft: `6px solid ${color}`,
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                    <span style={{ fontWeight: 'bold', textTransform: 'uppercase', color }}>{entry.detectedEmotion}</span>
                                    <span style={{ color: '#6B7280', fontSize: '0.875rem' }}>{new Date(entry.date).toLocaleDateString()}</span>
                                </div>
                                <p style={{ color: '#D1D5DB', lineHeight: '1.6', marginBottom: '1.5rem', fontSize: '1.125rem' }}>{entry.text}</p>
                                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem', fontSize: '0.875rem', fontStyle: 'italic', color: '#9CA3AF' }}>
                                    "{entry.reflection.substring(0, 100)}..."
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
