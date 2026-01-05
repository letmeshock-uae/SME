'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home,
    Map,
    FileText,
    BarChart3,
    Users,
    MapPin,
    Shield,
    Package,
    Building2,
    Globe,
    X,
} from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { GlassCard } from '@/components/ui/glass';
import { cn } from '@/lib/utils';

type Screen =
    | 'dashboard'
    | 'data'
    | 'licenses'
    | 'analytics'
    | 'competitors'
    | 'locations'
    | 'compliance'
    | 'services'
    | 'profile';

interface NavigationProps {
    currentScreen: Screen;
    onScreenChange: (screen: Screen) => void;
    showConfirmBanner?: boolean;
    onConfirmBannerClick?: () => void;
}

const navItems = [
    { id: 'dashboard', icon: Home, labelKey: 'dashboard' as const },
    { id: 'data', icon: Map, labelKey: 'dataManagement' as const },
    { id: 'licenses', icon: FileText, labelKey: 'licenses' as const },
    { id: 'analytics', icon: BarChart3, labelKey: 'analytics' as const },
    { id: 'competitors', icon: Users, labelKey: 'competitors' as const },
    { id: 'locations', icon: MapPin, labelKey: 'locations' as const },
    { id: 'compliance', icon: Shield, labelKey: 'compliance' as const },
    { id: 'services', icon: Package, labelKey: 'services' as const },
    { id: 'profile', icon: Building2, labelKey: 'profile' as const },
];

export function Navigation({ currentScreen, onScreenChange, showConfirmBanner = true, onConfirmBannerClick }: NavigationProps) {
    const { t, isRTL } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            {/* Top Navigation Bar */}
            <header className="fixed top-0 left-0 right-0 z-40 safe-area-top">
                <GlassCard variant="liquid" className="mx-4 mt-4 rounded-2xl">
                    <div className="flex items-center justify-between px-4 py-3">
                        {/* Logo */}
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                                <Building2 className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="font-semibold text-sm">{t('appName')}</h1>
                                <p className="text-[10px] text-muted-foreground">{t('tagline')}</p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            <LanguageToggle />
                            <button
                                onClick={() => setIsMenuOpen(true)}
                                className="p-2 rounded-xl hover:bg-white/10 transition-colors"
                            >
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    className="text-foreground"
                                >
                                    <rect y="3" width="20" height="2" rx="1" fill="currentColor" />
                                    <rect y="9" width="20" height="2" rx="1" fill="currentColor" />
                                    <rect y="15" width="20" height="2" rx="1" fill="currentColor" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </GlassCard>

                {/* Confirm Data Banner */}
                <AnimatePresence>
                    {showConfirmBanner && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mx-4 mt-2"
                        >
                            <button
                                onClick={onConfirmBannerClick}
                                className="w-full text-left"
                            >
                                <GlassCard className="px-4 py-2.5 flex items-center gap-3 hover:bg-white/30 active:scale-[0.98] transition-all cursor-pointer">
                                    <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                                    <p className="text-xs font-medium flex-1">{t('confirmData')}</p>
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        className={cn("text-muted-foreground", isRTL && "rotate-180")}
                                    >
                                        <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </GlassCard>
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* Full Screen Navigation Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 h-screen z-50"
                    >
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/50 backdrop-blur-3xl"
                            onClick={() => setIsMenuOpen(false)}
                        />

                        {/* Menu Content */}
                        <motion.div
                            initial={{ y: '-100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '-100%' }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="absolute inset-0 h-screen flex flex-col safe-area-bottom rounded-none"
                            style={{
                                background: 'rgba(255, 255, 255, 0.8)',
                                backdropFilter: 'blur(24px) saturate(180%)',
                                WebkitBackdropFilter: 'blur(24px) saturate(180%)',
                                border: 'none',
                            }}
                        >
                            <div className="flex-1 overflow-y-auto p-6 pb-6 safe-area-top">
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-lg font-semibold">{t('appName')}</h2>
                                    <button
                                        onClick={() => setIsMenuOpen(false)}
                                        className="p-2 rounded-full hover:bg-white/10 transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <nav className="space-y-1">
                                    {navItems.map((item) => {
                                        const Icon = item.icon;
                                        const isActive = currentScreen === item.id;

                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => {
                                                    onScreenChange(item.id as Screen);
                                                    setIsMenuOpen(false);
                                                }}
                                                className={cn(
                                                    'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all',
                                                    isActive
                                                        ? 'bg-primary/10 text-primary'
                                                        : 'hover:bg-white/10'
                                                )}
                                            >
                                                <Icon className="w-5 h-5" />
                                                <span className="font-medium text-sm">{t(item.labelKey)}</span>
                                            </button>
                                        );
                                    })}
                                </nav>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function LanguageToggle() {
    const { language, toggleLanguage } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-subtle hover:bg-white/20 transition-colors"
        >
            <Globe className="w-4 h-4" />
            <span className="text-xs font-medium uppercase">{language === 'en' ? 'AR' : 'EN'}</span>
        </button>
    );
}

export type { Screen };
