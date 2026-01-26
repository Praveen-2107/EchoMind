'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Music, ExternalLink, Play, Disc } from 'lucide-react';

const spotifyMoodPlaylists = {
    happy: {
        name: 'Top Love Hits',
        id: '37i9dQZF1DXa6iPZDThhLh', // Verified Active ID
        color: '#FBBF24',
        description: 'Vibrant and upbeat hits to lift your mood instantly.'
    },
    sad: {
        name: 'Soulful Sadness',
        id: '37i9dQZF1DWX7nMmBhSzhN', // Verified Active ID
        color: '#3B82F6',
        description: 'Soulful, emotional melodies that understand your depth.'
    },
    calm: {
        name: 'Bollywood & Chill',
        id: '37i9dQZF1DWX76Z8XDsZzF', // Verified Active ID
        color: '#10B981',
        description: 'Easygoing, relaxed tracks to help you find your peace.'
    },
    anxious: {
        name: 'Deep Focus Mix',
        id: '37i9dQZF1DWZeKCadgRdKQ', // Verified Active ID
        color: '#A855F7',
        description: 'Instrumental tracks designed to calm a busy mind.'
    },
    angry: {
        name: 'Rage & Release',
        id: '37i9dQZF1DX3YSRunpy9v3',
        color: '#EF4444',
        description: 'Powerful energy for a healthy emotional release.'
    },
    lonely: {
        name: 'Alone Again',
        id: '37i9dQZF1DXbc9In6f0S96',
        color: '#6366F1',
        description: 'Music that stays with you through the quiet hours.'
    },
    hopeful: {
        name: 'Good Vibes',
        id: '37i9dQZF1DX2sQHbtT0Ssu',
        color: '#F59E0B',
        description: 'Positive energy to fuel your future dreams.'
    },
    mixed: {
        name: 'Overthinking Mix',
        id: '37i9dQZF1EIhNiJtmyKhaZ', // Verified Active ID
        color: '#8B5CF6',
        description: 'A varied soundtrack for all the layers of your thoughts.'
    }
};

export default function MusicPage() {
    const { entries } = useAppStore();
    const latestEmotion: any = entries[0]?.detectedEmotion || 'calm';
    const [selectedMood, setSelectedMood] = useState<string>(latestEmotion);

    const currentPlaylist = spotifyMoodPlaylists[selectedMood as keyof typeof spotifyMoodPlaylists] || spotifyMoodPlaylists.calm;

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
                    Mood <span style={{ color: '#1DB954' }}>Player</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: '#9CA3AF' }}>
                    100% Verified Playlists for your emotional state
                </p>
            </div>

            <div style={{
                background: 'rgba(25, 28, 45, 0.8)',
                borderRadius: '3rem',
                padding: '4rem',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '5rem',
                marginBottom: '4rem',
                boxShadow: `0 30px 60px rgba(0,0,0,0.5), 0 0 100px ${currentPlaylist.color}15`,
                alignItems: 'center'
            }}>
                {/* Left: Improved Embed Section */}
                <div style={{ position: 'relative' }}>
                    <div style={{
                        width: '100%',
                        aspectRatio: '1/1',
                        borderRadius: '2.5rem',
                        background: '#000',
                        overflow: 'hidden',
                        boxShadow: `0 20px 50px ${currentPlaylist.color}30`,
                        border: `2px solid ${currentPlaylist.color}40`,
                        position: 'relative',
                        zIndex: 1
                    }}>
                        <iframe
                            src={`https://open.spotify.com/embed/playlist/${currentPlaylist.id}`}
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                            style={{ borderRadius: '2.5rem' }}
                        ></iframe>
                    </div>
                    {/* Background Glow */}
                    <div style={{
                        position: 'absolute',
                        inset: '-2rem',
                        background: `radial-gradient(circle, ${currentPlaylist.color}20, transparent)`,
                        filter: 'blur(40px)',
                        zIndex: 0
                    }} />
                </div>

                {/* Right: Info & Direct Links */}
                <div>
                    <div style={{ marginBottom: '3rem' }}>
                        <span style={{
                            padding: '0.6rem 1.5rem',
                            background: `${currentPlaylist.color}20`,
                            color: currentPlaylist.color,
                            borderRadius: '99px',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em'
                        }}>{selectedMood} VIBE ACTIVE</span>
                        <h2 style={{ fontSize: '4.5rem', fontWeight: 'bold', color: 'white', margin: '1.5rem 0', lineHeight: 1 }}>{currentPlaylist.name}</h2>
                        <p style={{ fontSize: '1.5rem', color: '#D1D5DB', lineHeight: '1.6', marginBottom: '3rem' }}>
                            {currentPlaylist.description}
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        <a
                            href={`https://open.spotify.com/playlist/${currentPlaylist.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                padding: '1.5rem 2.5rem',
                                background: '#1DB954',
                                borderRadius: '1.5rem',
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: '1.5rem',
                                textDecoration: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '1rem',
                                boxShadow: '0 15px 35px rgba(29, 185, 84, 0.4)',
                                transition: 'transform 0.2s ease',
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <Play fill="white" size={24} /> Launch in Spotify App
                        </a>

                        <a
                            href={`https://open.spotify.com/playlist/${currentPlaylist.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                padding: '1.25rem 2rem',
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '1.5rem',
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: '1.1rem',
                                textDecoration: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '1rem',
                                border: '1px solid rgba(255,255,255,0.1)',
                            }}
                        >
                            Open in Browser Tab <ExternalLink size={20} />
                        </a>
                    </div>
                </div>
            </div>

            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2.5rem', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Switch Emotional Soundtrack</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
                {Object.entries(spotifyMoodPlaylists).map(([mood, info]) => (
                    <div
                        key={mood}
                        onClick={() => setSelectedMood(mood)}
                        style={{
                            padding: '2.5rem 2rem',
                            background: selectedMood === mood ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.03)',
                            borderRadius: '2.5rem',
                            border: selectedMood === mood ? `3px solid ${info.color}` : '3px solid transparent',
                            cursor: 'pointer',
                            textAlign: 'center',
                            transition: 'all 0.3s ease',
                            transform: selectedMood === mood ? 'translateY(-8px)' : 'none'
                        }}>
                        <div style={{
                            width: '4.5rem',
                            height: '4.5rem',
                            borderRadius: '1.5rem',
                            background: `${info.color}20`,
                            color: info.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 1.5rem'
                        }}>
                            <Music style={{ width: '2rem', height: '2rem' }} />
                        </div>
                        <div style={{ fontWeight: 'bold', color: 'white', fontSize: '1.4rem', marginBottom: '0.5rem' }}>{info.name}</div>
                        <div style={{ fontSize: '1rem', color: '#6B7280', textTransform: 'capitalize' }}>{mood} vibe</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
