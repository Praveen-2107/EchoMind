'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    glow?: boolean;
    glowColor?: string;
}

export default function GlassCard({
    children,
    className = '',
    hover = true,
    glow = false,
    glowColor = '#A855F7'
}: GlassCardProps) {
    return (
        <motion.div
            className={`glass rounded-2xl p-6 ${className}`}
            style={{
                boxShadow: glow ? `0 0 30px ${glowColor}40` : undefined,
            }}
            whileHover={hover ? {
                scale: 1.02,
                boxShadow: glow ? `0 0 40px ${glowColor}60` : '0 10px 30px rgba(0,0,0,0.3)',
            } : {}}
            transition={{ duration: 0.3 }}
        >
            {children}
        </motion.div>
    );
}
