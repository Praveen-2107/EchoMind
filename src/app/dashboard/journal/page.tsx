'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

export default function JournalPage() {
    const { entries } = useAppStore();

    const emotionColors: Record<string, string> = {
        happy: '#FBBF24', sad: '#3B82F6', calm: '#10B981', angry: '#EF4444',
        anxious: '#A855F7', lonely: '#6366F1', hopeful: '#F59E0B', mixed: '#8B5CF6'
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
                    Your <span style={{ color: '#A855F7' }}>Journal</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: '#9CA3AF' }}>
                    Explore your full emotional history
                </p>
            </div>

            {entries.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                    {entries.map((entry) => {
                        const color = emotionColors[entry.detectedEmotion] || '#9CA3AF';
                        return (
                            <div key={entry.id} style={{
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '1.5rem',
                                padding: '2rem',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderLeft: `6px solid ${color}`,
                                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                    <span style={{ fontWeight: 'bold', textTransform: 'uppercase', color }}>{entry.detectedEmotion}</span>
                                    <span style={{ color: '#6B7280', fontSize: '0.875rem' }}>{new Date(entry.date).toLocaleDateString()}</span>
                                </div>
                                <p style={{ color: '#D1D5DB', lineHeight: '1.6', marginBottom: '1.5rem', fontSize: '1.125rem' }}>{entry.text}</p>
                                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem', fontSize: '0.875rem', color: '#9CA3AF' }}>
                                    <div style={{ fontWeight: 'bold', color: '#D1D5DB', marginBottom: '0.5rem' }}>🤖 AI Insight</div>
                                    "{entry.reflection}"
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '10rem 0' }}>
                    <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>✍️</div>
                    <h2 style={{ fontSize: '2rem', color: 'white' }}>No entries found</h2>
                    <p style={{ color: '#9CA3AF' }}>Start by sharing your feelings on the Today page.</p>
                </div>
            )}
        </div>
    );
}
