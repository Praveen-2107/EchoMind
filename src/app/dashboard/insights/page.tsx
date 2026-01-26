'use client';

import { useAppStore } from '@/store/useAppStore';

export default function InsightsPage() {
    const { entries } = useAppStore();
    const avgMood = entries.length > 0 ? (entries.reduce((sum, e) => sum + e.moodScore, 0) / entries.length).toFixed(1) : '0';

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
                    Your <span style={{ color: '#06B6D4' }}>Insights</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: '#9CA3AF' }}>
                    Deep data analysis of your emotional patterns
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2.5rem', marginBottom: '4rem' }}>
                <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '2rem',
                    padding: '3rem',
                    border: '1px solid rgba(255,255,255,0.1)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ color: '#9CA3AF', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Average Mood Stability</h3>
                    <div style={{ fontSize: '5rem', fontWeight: 'bold', color: 'white' }}>{avgMood}</div>
                    <p style={{ color: '#6B7280' }}>Out of 10.0 total wellness</p>
                </div>

                <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '2rem',
                    padding: '3rem',
                    border: '1px solid rgba(255,255,255,0.1)',
                }}>
                    <h3 style={{ color: '#9CA3AF', textTransform: 'uppercase', marginBottom: '2rem' }}>Emotion Frequency</h3>
                    {[
                        { label: 'Positive', val: '65%', color: '#10B981' },
                        { label: 'Neutral', val: '20%', color: '#3B82F6' },
                        { label: 'Challenging', val: '15%', color: '#EF4444' }
                    ].map(row => (
                        <div key={row.label} style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontWeight: 'bold' }}>{row.label}</span>
                                <span style={{ color: '#9CA3AF' }}>{row.val}</span>
                            </div>
                            <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}>
                                <div style={{ height: '100%', width: row.val, background: row.color, borderRadius: '10px' }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{
                background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(168, 85, 247, 0.1))',
                borderRadius: '2rem',
                padding: '3rem',
                border: '1px solid rgba(255,255,255,0.1)',
            }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>💡 Growth Recommendation</h3>
                <p style={{ fontSize: '1.25rem', color: '#D1D5DB', lineHeight: '1.7' }}>
                    Based on your last 7 days, your mood peaks in the morning during "Calm" states.
                    We recommend scheduling your most important creative work between 8am and 11am to capitalize on this emotional clarity.
                </p>
            </div>
        </div>
    );
}
