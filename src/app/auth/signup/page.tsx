'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Sparkles, Mail, Lock, User, Shield, Music, TrendingUp, Brain, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function SignupPage() {
    const router = useRouter();
    const login = useAppStore(state => state.login);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Brief artificial delay for "premium" feel
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Demo signup
        login({
            id: 'demo-user',
            name: name || 'New User',
            email: email || 'user@echomind.app',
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
                    left: '-10%',
                    width: '40rem',
                    height: '40rem',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15), transparent)',
                    filter: 'blur(80px)',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '-10%',
                    right: '-10%',
                    width: '40rem',
                    height: '40rem',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent)',
                    filter: 'blur(80px)',
                }} />
            </div>

            <div style={{
                width: '100%',
                maxWidth: '1100px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '4rem',
                alignItems: 'center',
                position: 'relative',
                zIndex: 1
            }}>
                {/* Left Side: Branding & Info */}
                <div style={{ display: 'none', flexDirection: 'column', gap: '2.5rem' } as any}>
                    {/* Note: This div is shown on larger screens via media query or similar logic, 
                      but for simplicity in inline style, I'll use a responsive container approach */}
                </div>

                {/* For this specific implementation, I'll use a more standard layout that works well on all screens */}
                <div className="hidden md:flex" style={{ flexDirection: 'column', gap: '2rem' }}>
                    <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: '3.5rem',
                            height: '3.5rem',
                            borderRadius: '1.25rem',
                            background: 'linear-gradient(135deg, #A855F7, #EC4899)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 10px 20px rgba(168, 85, 247, 0.3)'
                        }}>
                            <Sparkles style={{ width: '2rem', height: '2rem', color: 'white' }} />
                        </div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #A855F7, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
                            EchoMind
                        </h1>
                    </Link>

                    <h2 style={{ fontSize: '4.5rem', fontWeight: 'bold', lineHeight: 1.1, margin: '2rem 0' }}>
                        Begin your <span style={{ background: 'linear-gradient(135deg, #A855F7, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>wellness</span> journey
                    </h2>

                    <p style={{ fontSize: '1.25rem', color: '#9CA3AF', lineHeight: 1.6, maxWidth: '500px' }}>
                        Join thousands who are transforming their relationship with their emotions through music and AI-powered insights.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
                        {[
                            { icon: Brain, text: 'AI-powered emotion detection', color: '#A855F7' },
                            { icon: Music, text: 'Personalized music recommendations', color: '#3B82F6' },
                            { icon: TrendingUp, text: 'Track your emotional growth', color: '#EC4899' },
                            { icon: Shield, text: '100% private and encrypted', color: '#10B981' },
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    width: '2.5rem',
                                    height: '2.5rem',
                                    borderRadius: '0.75rem',
                                    background: `${item.color}20`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <item.icon style={{ width: '1.25rem', height: '1.25rem', color: item.color }} />
                                </div>
                                <span style={{ fontSize: '1.125rem', fontWeight: 500, color: '#D1D5DB' }}>{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side: Signup Form */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '2.5rem',
                    padding: '3.5rem',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.75rem', color: 'white' }}>Create Account</h2>
                        <p style={{ fontSize: '1.125rem', color: '#9CA3AF' }}>Join EchoMind today</p>
                    </div>

                    <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {/* Name Input */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#D1D5DB', marginLeft: '0.25rem' }}>Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <User style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', width: '1.25rem', height: '1.25rem', color: '#6B7280' }} />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your full name"
                                    style={{
                                        width: '100%',
                                        padding: '1rem 1rem 1rem 3.5rem',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '1rem',
                                        color: 'white',
                                        fontSize: '1rem',
                                        outline: 'none',
                                        transition: 'all 0.2s'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Email Input */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#D1D5DB', marginLeft: '0.25rem' }}>Email Address</label>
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
                                        padding: '1rem 1rem 1rem 3.5rem',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '1rem',
                                        color: 'white',
                                        fontSize: '1rem',
                                        outline: 'none',
                                        transition: 'all 0.2s'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#D1D5DB', marginLeft: '0.25rem' }}>Password</label>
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
                                        padding: '1rem 1rem 1rem 3.5rem',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '1rem',
                                        color: 'white',
                                        fontSize: '1rem',
                                        outline: 'none',
                                        transition: 'all 0.2s'
                                    }}
                                />
                            </div>
                            <span style={{ fontSize: '0.75rem', color: '#6B7280', marginLeft: '0.25rem' }}>Must be at least 8 characters</span>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            style={{
                                width: '100%',
                                padding: '1.125rem',
                                background: 'linear-gradient(135deg, #A855F7, #EC4899)',
                                border: 'none',
                                borderRadius: '1rem',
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
                                <div style={{
                                    width: '1.5rem',
                                    height: '1.5rem',
                                    border: '3px solid rgba(255,255,255,0.3)',
                                    borderTopColor: 'white',
                                    borderRadius: '50%',
                                    animation: 'spin 0.8s linear infinite'
                                }} />
                            ) : (
                                <>
                                    Create Account
                                    <ArrowRight style={{ width: '1.25rem', height: '1.25rem' }} />
                                </>
                            )}
                        </button>
                    </form>

                    <div style={{ position: 'relative', margin: '2.5rem 0', textAlign: 'center' }}>
                        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'rgba(255, 255, 255, 0.1)', zIndex: 0 }} />
                        <span style={{ position: 'relative', background: 'rgb(18, 21, 31)', padding: '0 1rem', fontSize: '0.875rem', color: '#6B7280', zIndex: 1 }}>Or register with</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <button style={{
                            padding: '0.875rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '1rem',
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
                            borderRadius: '1rem',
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

                    <p style={{ marginTop: '2.5rem', textAlign: 'center', color: '#9CA3AF', fontSize: '1rem' }}>
                        Already have an account?{' '}
                        <Link href="/auth/login" style={{ color: '#A855F7', fontWeight: 'bold', textDecoration: 'none' }}>
                            Sign in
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
