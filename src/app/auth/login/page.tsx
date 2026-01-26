'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Sparkles, Mail, Lock, ArrowRight, LogIn } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function LoginPage() {
    const router = useRouter();
    const login = useAppStore(state => state.login);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        await new Promise(resolve => setTimeout(resolve, 1000));

        // Demo login
        login({
            id: 'demo-user',
            name: 'Demo User',
            email: email || 'demo@echomind.app',
        });

        router.push('/dashboard');
    };

    return (
        <div style={{ minHeight: '100vh', background: '#0B0E14', color: '#F9FAFB', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
            {/* Animated Background Elements */}
            <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
                <div style={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-10%',
                    width: '45rem',
                    height: '45rem',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12), transparent)',
                    filter: 'blur(100px)',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '-10%',
                    left: '-10%',
                    width: '45rem',
                    height: '45rem',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.12), transparent)',
                    filter: 'blur(100px)',
                }} />
            </div>

            <div style={{
                width: '100%',
                maxWidth: '1000px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '5rem',
                alignItems: 'center',
                position: 'relative',
                zIndex: 1
            }}>
                {/* Left Side: Branding */}
                <div className="hidden md:flex" style={{ flexDirection: 'column', gap: '2rem' }}>
                    <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: '3.5rem',
                            height: '3.5rem',
                            borderRadius: '1.25rem',
                            background: 'linear-gradient(135deg, #A855F7, #3B82F6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <Sparkles style={{ width: '2rem', height: '2rem', color: 'white' }} />
                        </div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #A855F7, #3B82F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
                            EchoMind
                        </h1>
                    </Link>

                    <h2 style={{ fontSize: '4rem', fontWeight: 'bold', lineHeight: 1.2, margin: '1.5rem 0' }}>
                        Welcome back to your <span style={{ color: '#A855F7' }}>inner</span> world
                    </h2>

                    <p style={{ fontSize: '1.25rem', color: '#9CA3AF', lineHeight: 1.7, maxWidth: '450px' }}>
                        Continue your journey of emotional discovery. Your journals, music, and insights are waiting for you.
                    </p>

                    <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1.5rem', border: '1px solid rgba(255,255,255,0.05)', maxWidth: '400px' }}>
                        <p style={{ fontSize: '1rem', color: '#9CA3AF', fontStyle: 'italic', margin: 0 }}>
                            "The music of the soul is heard by the universe."
                        </p>
                    </div>
                </div>

                {/* Right Side: Login Form */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    backdropFilter: 'blur(30px)',
                    borderRadius: '2.5rem',
                    padding: '3.5rem',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.6)'
                }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>Sign In</h2>
                        <p style={{ fontSize: '1.125rem', color: '#9CA3AF' }}>Enter your details to continue</p>
                    </div>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {/* Email Input */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#D1D5DB' }}>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <Mail style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', width: '1.25rem', height: '1.25rem', color: '#6B7280' }} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    style={{
                                        width: '100%',
                                        padding: '1.125rem 1.125rem 1.125rem 3.5rem',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '1.125rem',
                                        color: 'white',
                                        fontSize: '1rem',
                                        outline: 'none',
                                    }}
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#D1D5DB' }}>Password</label>
                                <a href="#" style={{ fontSize: '0.75rem', color: '#A855F7', textDecoration: 'none' }}>Forgot?</a>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <Lock style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', width: '1.25rem', height: '1.25rem', color: '#6B7280' }} />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    style={{
                                        width: '100%',
                                        padding: '1.125rem 1.125rem 1.125rem 3.5rem',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '1.125rem',
                                        color: 'white',
                                        fontSize: '1rem',
                                        outline: 'none',
                                    }}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            style={{
                                width: '100%',
                                padding: '1.125rem',
                                background: 'linear-gradient(135deg, #A855F7, #3B82F6)',
                                border: 'none',
                                borderRadius: '1.125rem',
                                color: 'white',
                                fontSize: '1.125rem',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                marginTop: '1rem',
                                boxShadow: '0 15px 30px rgba(168, 85, 247, 0.3)',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem',
                                opacity: isSubmitting ? 0.7 : 1
                            }}
                        >
                            {isSubmitting ? (
                                <div style={{ width: '1.5rem', height: '1.5rem', border: '3px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                            ) : (
                                <>
                                    Sign In
                                    <LogIn style={{ width: '1.25rem', height: '1.25rem' }} />
                                </>
                            )}
                        </button>
                    </form>

                    <div style={{ position: 'relative', margin: '2.5rem 0', textAlign: 'center' }}>
                        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'rgba(255, 255, 255, 0.1)', zIndex: 0 }} />
                        <span style={{ position: 'relative', background: 'rgb(22, 25, 36)', padding: '0 1rem', fontSize: '0.875rem', color: '#6B7280', zIndex: 1 }}>Or continue with</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <button style={{
                            padding: '0.875rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '1.125rem',
                            color: '#D1D5DB',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem'
                        }}>
                            <img src="https://www.gstatic.com/images/branding/googleg/1x/googleg_standard_color_128dp.png" alt="Google" style={{ width: '1.25rem', height: '1.25rem' }} />
                            Google
                        </button>
                        <button style={{
                            padding: '0.875rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '1.125rem',
                            color: '#D1D5DB',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem'
                        }}>
                            <svg style={{ width: '1.25rem', height: '1.25rem', fill: 'currentColor' }} viewBox="0 0 24 24">
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                            </svg>
                            GitHub
                        </button>
                    </div>

                    <p style={{ marginTop: '3rem', textAlign: 'center', color: '#9CA3AF', fontSize: '1rem' }}>
                        Don't have an account?{' '}
                        <Link href="/auth/signup" style={{ color: '#A855F7', fontWeight: 'bold', textDecoration: 'none' }}>
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
                @media (max-width: 768px) {
                    .hidden.md\\:flex {
                        display: none !important;
                    }
                }
            ` }} />
        </div>
    );
}
