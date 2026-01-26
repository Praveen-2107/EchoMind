'use client';

import { motion } from 'framer-motion';
import { EmotionType } from '@/store/useAppStore';
import { getEmotionColor, getEmotionGradient } from '@/utils/helpers';

interface EmotionOrbProps {
    emotion: EmotionType;
    size?: 'small' | 'medium' | 'large';
    animated?: boolean;
}

export default function EmotionOrb({ emotion, size = 'medium', animated = true }: EmotionOrbProps) {
    const sizeClasses = {
        small: 'w-16 h-16',
        medium: 'w-32 h-32',
        large: 'w-48 h-48',
    };

    const color = getEmotionColor(emotion);
    const gradient = getEmotionGradient(emotion);

    return (
        <div className="relative flex items-center justify-center">
            {/* Outer glow rings */}
            {animated && (
                <>
                    <motion.div
                        className={`absolute ${sizeClasses[size]} rounded-full opacity-20`}
                        style={{ background: gradient }}
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.2, 0.1, 0.2],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                    <motion.div
                        className={`absolute ${sizeClasses[size]} rounded-full opacity-30`}
                        style={{ background: gradient }}
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.15, 0.3],
                        }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 0.5,
                        }}
                    />
                </>
            )}

            {/* Main orb */}
            <motion.div
                className={`relative ${sizeClasses[size]} rounded-full flex items-center justify-center`}
                style={{
                    background: gradient,
                    boxShadow: `0 0 60px ${color}80, 0 0 100px ${color}40`,
                }}
                animate={animated ? {
                    scale: [1, 1.05, 1],
                } : {}}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                {/* Inner highlight */}
                <div
                    className="absolute top-4 left-4 w-1/3 h-1/3 rounded-full bg-white opacity-30 blur-xl"
                />

                {/* Emotion label */}
                <span className="relative z-10 text-white font-bold text-sm uppercase tracking-wider">
                    {emotion}
                </span>
            </motion.div>

            {/* Floating particles */}
            {animated && (
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 rounded-full"
                            style={{
                                background: color,
                                left: `${20 + i * 15}%`,
                                top: `${30 + (i % 3) * 20}%`,
                            }}
                            animate={{
                                y: [-20, -40, -20],
                                opacity: [0, 1, 0],
                                scale: [0, 1, 0],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: i * 0.5,
                                ease: 'easeOut',
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
