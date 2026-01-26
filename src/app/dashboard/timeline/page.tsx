'use client';

import { useAppStore } from '@/store/useAppStore';

export default function TimelinePage() {
    const { entries } = useAppStore();

    const emotionColors: Record<string, string> = {
        happy: '#FBBF24', sad: '#3B82F6', calm: '#10B981', angry: '#EF4444',
        anxious: '#A855F7', lonely: '#6366F1', hopeful: '#F59E0B', mixed: '#8B5CF6'
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
                    Emotional <span style={{ color: '#EC4899' }}>Timeline</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: '#9CA3AF' }}>
                    Your journey through time and emotions
                </p>
            </div>

            <div style={{ position: 'relative', paddingLeft: '4rem' }}>
                {/* The vertical line */}
                <div style={{
                    position: 'absolute',
                    left: '1.5rem',
                    top: 0,
                    bottom: 0,
                    width: '2px',
                    background: 'linear-gradient(to bottom, #A855F7, #EC4899, transparent)',
                }} />

                {entries.map((entry, index) => {
                    const color = emotionColors[entry.detectedEmotion] || '#9CA3AF';
                    return (
                        <div key={entry.id} style={{ marginBottom: '4rem', position: 'relative' }}>
                            {/* Timeline marker */}
                            <div style={{
                                position: 'absolute',
                                left: '-3.25rem',
                                top: '0',
                                width: '1.5rem',
                                height: '1.5rem',
                                borderRadius: '50%',
                                background: color,
                                boxShadow: `0 0 20px ${color}`,
                                zIndex: 2,
                            }} />

                            <div style={{
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '2rem',
                                padding: '2.5rem',
                                border: '1px solid rgba(255,255,255,0.1)',
                                display: 'grid',
                                gridTemplateColumns: 'minmax(100px, 150px) 1fr',
                                gap: '2rem',
                            }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.25rem', fontWeight: 'bold', borderBottom: `2px solid ${color}`, pb: '0.5rem', mb: '0.5rem' }}>
                                        {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                    <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                                        {new Date(entry.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>

                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 1rem',
                                            background: `${color}20`,
                                            color: color,
                                            borderRadius: '99px',
                                            fontWeight: 'bold',
                                            fontSize: '0.875rem',
                                            textTransform: 'uppercase'
                                        }}>{entry.detectedEmotion}</span>
                                        <span style={{ color: '#9CA3AF' }}>• Mood Score: {entry.moodScore}/10</span>
                                    </div>
                                    <p style={{ fontSize: '1.25rem', color: 'white', lineHeight: '1.6', marginBottom: '1.5rem' }}>{entry.text}</p>
                                    <div style={{
                                        padding: '1.5rem',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: '1.5rem',
                                        fontSize: '1rem',
                                        color: '#D1D5DB',
                                        fontStyle: 'italic',
                                        borderLeft: `4px solid ${color}`
                                    }}>
                                        {entry.reflection}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
