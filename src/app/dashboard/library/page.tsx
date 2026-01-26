'use client';

import { useAppStore } from '@/store/useAppStore';

export default function LibraryPage() {
    const { entries } = useAppStore();

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
                    Your <span style={{ color: '#FBBF24' }}>Archives</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: '#9CA3AF' }}>
                    {entries.length} total entries recorded
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {entries.map(entry => (
                    <div key={entry.id} style={{
                        background: 'rgba(255,255,255,0.03)',
                        borderRadius: '1.25rem',
                        padding: '1.5rem',
                        border: '1px solid rgba(255,255,255,0.05)',
                        transition: 'background 0.2s ease',
                        cursor: 'default'
                    }}>
                        <div style={{ fontSize: '0.75rem', color: '#6B7280', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
                            {new Date(entry.date).toLocaleDateString()}
                        </div>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem', textTransform: 'capitalize' }}>
                            {entry.detectedEmotion}
                        </h3>
                        <p style={{ color: '#9CA3AF', fontSize: '0.875rem', lineHeight: '1.5', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                            {entry.text}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
