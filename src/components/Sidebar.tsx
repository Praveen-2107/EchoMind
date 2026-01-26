'use client';

import { motion } from 'framer-motion';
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

const navItems = [
    { name: 'Today', href: '/dashboard', icon: Home },
    { name: 'Journal', href: '/dashboard/journal', icon: BookOpen },
    { name: 'Music', href: '/dashboard/music', icon: Music },
    { name: 'Timeline', href: '/dashboard/timeline', icon: TrendingUp },
    { name: 'Insights', href: '/dashboard/insights', icon: BarChart3 },
    { name: 'Library', href: '/dashboard/library', icon: Library },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <motion.aside
            className="fixed left-0 top-0 h-screen w-64 glass-strong border-r border-white/10 p-6 flex flex-col z-40"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Logo */}
            <Link href="/dashboard" className="mb-12">
                <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.05 }}
                >
                    <div className="w-10 h-10 rounded-xl gradient-purple-blue flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-display font-bold text-gradient">
                            EchoMind
                        </h1>
                        <p className="text-xs text-gray-400">Your emotional companion</p>
                    </div>
                </motion.div>
            </Link>

            {/* Navigation */}
            <nav className="flex-1 space-y-2">
                {navItems.map((item, index) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link key={item.href} href={item.href}>
                            <motion.div
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                                        ? 'bg-white/10 text-white'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ x: 5 }}
                            >
                                <Icon className="w-5 h-5" />
                                <span className="font-medium">{item.name}</span>
                                {isActive && (
                                    <motion.div
                                        className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-purple"
                                        layoutId="activeIndicator"
                                    />
                                )}
                            </motion.div>
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="pt-6 border-t border-white/10">
                <p className="text-xs text-gray-500 text-center">
                    Your thoughts are encrypted<br />and private
                </p>
            </div>
        </motion.aside>
    );
}
