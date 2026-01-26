'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { generateDemoEntries } from '@/utils/helpers';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Home,
    BookOpen,
    Music,
    TrendingUp,
    BarChart3,
    Library,
    Settings,
    Sparkles
} from 'lucide-react';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { entries, setEntries } = useAppStore();
    const pathname = usePathname();

    // Load demo data on mount
    useEffect(() => {
        if (entries.length === 0) {
            setEntries(generateDemoEntries());
        }
    }, [entries.length, setEntries]);

    const navItems = [
        { name: 'Today', href: '/dashboard', icon: Home },
        { name: 'Journal', href: '/dashboard/journal', icon: BookOpen },
        { name: 'Music', href: '/dashboard/music', icon: Music },
        { name: 'Timeline', href: '/dashboard/timeline', icon: TrendingUp },
        { name: 'Insights', href: '/dashboard/insights', icon: BarChart3 },
        { name: 'Library', href: '/dashboard/library', icon: Library },
        { name: 'Settings', href: '/dashboard/settings', icon: Settings },
    ];

    return (
        <div style={{ minHeight: '100vh', background: '#0B0E14', color: '#F9FAFB', display: 'flex' }}>
            {/* Fixed Sidebar */}
            <aside style={{
                width: '18rem',
                background: 'rgba(15, 18, 32, 0.95)',
                backdropFilter: 'blur(20px)',
                borderRight: '1px solid rgba(255,255,255,0.1)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                height: '100vh',
                zIndex: 100,
                boxShadow: '10px 0 30px rgba(0,0,0,0.5)'
            }}>
                <Link href="/dashboard" style={{ textDecoration: 'none', marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '2.5rem',
                            height: '2.5rem',
                            borderRadius: '0.75rem',
                            background: 'linear-gradient(135deg, #A855F7, #3B82F6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <Sparkles style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
                        </div>
                        <div>
                            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #A855F7, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
                                EchoMind
                            </h1>
                            <p style={{ fontSize: '0.625rem', color: '#9CA3AF', margin: 0 }}>Your emotional companion</p>
                        </div>
                    </div>
                </Link>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '1rem',
                                    borderRadius: '1rem',
                                    color: isActive ? 'white' : '#9CA3AF',
                                    background: isActive ? 'rgba(168, 85, 247, 0.2)' : 'transparent',
                                    border: isActive ? '1px solid rgba(168, 85, 247, 0.3)' : '1px solid transparent',
                                    transition: 'all 0.2s',
                                    cursor: 'pointer',
                                }}>
                                    <Icon style={{ width: '1.25rem', height: '1.25rem' }} />
                                    <span style={{ fontWeight: 600 }}>{item.name}</span>
                                </div>
                            </Link>
                        );
                    })}
                </nav>

                <div style={{ paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <p style={{ fontSize: '0.75rem', color: '#6B7280', textAlign: 'center' }}>
                        Your thoughts are encrypted<br />and private
                    </p>
                </div>
            </aside>

            {/* Main Content Area with sidebar offset */}
            <main style={{
                marginLeft: '18rem',
                flex: 1,
                padding: '3rem',
                minHeight: '100vh',
                position: 'relative',
                zIndex: 10
            }}>
                {/* Universal Background for all dashboard pages */}
                <div style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
                    <div style={{
                        position: 'absolute',
                        bottom: '10%',
                        right: '10%',
                        width: '30rem',
                        height: '30rem',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.05), transparent)',
                        filter: 'blur(100px)',
                    }} />
                </div>

                {children}
            </main>
        </div>
    );
}
