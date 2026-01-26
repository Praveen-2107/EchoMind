'use client';

import { useAppStore } from '@/store/useAppStore';
import { User, Shield, Bell, Download, Trash2, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SettingsPage() {
    const router = useRouter();
    const { user, logout } = useAppStore();
    const [mounted, setMounted] = useState(false);

    // Handle hydration mismatch
    useEffect(() => {
        setMounted(true);
    }, []);

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    if (!mounted) return null;

    const displayName = user?.name || 'Demo User';
    const displayEmail = user?.email || 'demo@echomind.app';

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
                    Account <span style={{ color: '#9CA3AF' }}>Settings</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: '#9CA3AF' }}>
                    Manage your privacy and account preferences
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Profile Card */}
                <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '2rem',
                    padding: '2.5rem',
                    border: '1px solid rgba(255,255,255,0.1)',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                        <div style={{
                            width: '5rem',
                            height: '5rem',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #A855F7, #3B82F6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '2rem',
                            fontWeight: 'bold',
                            color: 'white'
                        }}>{displayName.charAt(0).toUpperCase()}</div>
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>{displayName}</h2>
                            <p style={{ color: '#9CA3AF' }}>{displayEmail}</p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {[
                            { icon: User, label: 'Full Name', val: displayName },
                            { icon: Shield, label: 'Encryption', val: 'Active (AES-256)' },
                            { icon: Bell, label: 'Daily Reminder', val: '8:00 AM' },
                        ].map(item => (
                            <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <item.icon style={{ color: '#9CA3AF', width: '1.25rem' }} />
                                    <span style={{ fontWeight: 600 }}>{item.label}</span>
                                </div>
                                <span style={{ color: '#9CA3AF' }}>{item.val}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Danger Zone */}
                <div style={{
                    background: 'rgba(239, 68, 68, 0.05)',
                    borderRadius: '2rem',
                    padding: '2.5rem',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                }}>
                    <h3 style={{ color: '#EF4444', fontWeight: 'bold', marginBottom: '1.5rem', fontSize: '1.25rem' }}>Data Management</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '1rem', color: 'white', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600 }}>
                            <Download size={18} /> Export Data (.json)
                        </button>
                        <button style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '1rem', color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.2)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600 }}>
                            <Trash2 size={18} /> Delete Forever
                        </button>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    style={{
                        padding: '1.25rem',
                        background: 'white',
                        borderRadius: '1.25rem',
                        color: '#0B0E14',
                        fontWeight: 'bold',
                        fontSize: '1.125rem',
                        cursor: 'pointer',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.75rem',
                        marginTop: '1rem'
                    }}>
                    <LogOut size={20} /> Sign Out
                </button>
            </div>
        </div>
    );
}

