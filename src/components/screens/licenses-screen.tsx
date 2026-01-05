'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Calendar, AlertTriangle, Clock, ChevronRight, Plus } from 'lucide-react';
import { GlassCard, StatusBadge } from '@/components/ui/glass';
import { useLanguage } from '@/lib/language-context';
import { organization } from '@/lib/data';
import { cn } from '@/lib/utils';

export function LicensesScreen() {
    const { t, language, isRTL } = useLanguage();
    const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return new Intl.DateTimeFormat(language === 'ar' ? 'ar-SA' : 'en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        }).format(date);
    };

    const getDaysUntilExpiry = (dateStr: string) => {
        const today = new Date();
        const expiry = new Date(dateStr);
        const diff = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return diff;
    };

    return (
        <div className="pt-36 pb-32 px-4 space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-xl font-semibold mb-2">{t('licenses')}</h2>
                <p className="text-sm text-muted-foreground">
                    {language === 'en'
                        ? 'Manage your business licenses and permits'
                        : 'إدارة التراخيص والتصاريح التجارية'}
                </p>
            </motion.div>

            {/* License Overview */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-3 gap-3"
            >
                <GlassCard className="p-4 text-center">
                    <p className="text-2xl font-bold text-green-500">
                        {organization.branches.filter((b) => b.license.status === 'active').length}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{t('active')}</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                    <p className="text-2xl font-bold text-yellow-500">
                        {organization.branches.filter((b) => b.license.status === 'pending').length}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{t('pending')}</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                    <p className="text-2xl font-bold text-red-500">
                        {organization.branches.filter((b) => b.license.status === 'expired').length}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{t('expired')}</p>
                </GlassCard>
            </motion.div>

            {/* License Cards */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
            >
                {organization.branches.map((branch) => {
                    const daysUntilExpiry = getDaysUntilExpiry(branch.license.expiryDate);
                    const isExpiringSoon = daysUntilExpiry <= 30 && daysUntilExpiry > 0;
                    const isExpanded = selectedBranch === branch.id;

                    return (
                        <motion.div key={branch.id} layout>
                            <GlassCard
                                className={cn(
                                    'overflow-hidden transition-all',
                                    isExpiringSoon && 'border-l-4 border-l-yellow-500'
                                )}
                            >
                                <button
                                    onClick={() => setSelectedBranch(isExpanded ? null : branch.id)}
                                    className="w-full p-4 text-left"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            <div
                                                className={cn(
                                                    'w-10 h-10 rounded-xl flex items-center justify-center',
                                                    branch.license.status === 'active' && 'bg-green-500/15',
                                                    branch.license.status === 'pending' && 'bg-yellow-500/15',
                                                    branch.license.status === 'expired' && 'bg-red-500/15'
                                                )}
                                            >
                                                <FileText
                                                    className={cn(
                                                        'w-5 h-5',
                                                        branch.license.status === 'active' && 'text-green-500',
                                                        branch.license.status === 'pending' && 'text-yellow-500',
                                                        branch.license.status === 'expired' && 'text-red-500'
                                                    )}
                                                />
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-sm">
                                                    {language === 'en' ? branch.name : branch.nameAr}
                                                </h4>
                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                    {language === 'en'
                                                        ? branch.license.type
                                                        : branch.license.typeAr}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <StatusBadge status={branch.license.status}>
                                                {t(branch.license.status)}
                                            </StatusBadge>
                                            <ChevronRight
                                                className={cn(
                                                    'w-4 h-4 text-muted-foreground transition-transform',
                                                    isExpanded && 'rotate-90'
                                                )}
                                            />
                                        </div>
                                    </div>

                                    {/* Expiry Warning */}
                                    {isExpiringSoon && (
                                        <div className="flex items-center gap-2 mt-3 p-2 rounded-lg bg-yellow-500/10">
                                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                                            <p className="text-xs text-yellow-600">
                                                {language === 'en'
                                                    ? `Expires in ${daysUntilExpiry} days`
                                                    : `ينتهي خلال ${daysUntilExpiry} يوم`}
                                            </p>
                                        </div>
                                    )}
                                </button>

                                {/* Expanded Content */}
                                {isExpanded && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="border-t border-white/10"
                                    >
                                        <div className="p-4 space-y-4">
                                            {/* License Details */}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-xs text-muted-foreground">{t('issuedOn')}</p>
                                                    <p className="text-sm font-medium mt-0.5">
                                                        {formatDate(branch.license.issueDate)}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-muted-foreground">{t('expiresOn')}</p>
                                                    <p className="text-sm font-medium mt-0.5">
                                                        {formatDate(branch.license.expiryDate)}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Extensions */}
                                            {branch.license.extensions.length > 0 && (
                                                <div>
                                                    <h5 className="text-sm font-medium mb-2">{t('extensions')}</h5>
                                                    <div className="space-y-2">
                                                        {branch.license.extensions.map((ext) => (
                                                            <div
                                                                key={ext.id}
                                                                className="flex items-center justify-between p-3 rounded-xl glass-subtle"
                                                            >
                                                                <div className="flex items-center gap-2">
                                                                    <div className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center">
                                                                        <Plus className="w-4 h-4 text-purple-500" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-sm font-medium">
                                                                            {language === 'en' ? ext.name : ext.nameAr}
                                                                        </p>
                                                                        <p className="text-xs text-muted-foreground">
                                                                            {t('expiresOn')}: {formatDate(ext.expiryDate)}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                                <StatusBadge status={ext.status}>
                                                                    {t(ext.status)}
                                                                </StatusBadge>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Actions */}
                                            <div className="flex gap-2">
                                                <button className="flex-1 py-2.5 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-medium">
                                                    {t('renewLicense')}
                                                </button>
                                                <button className="py-2.5 px-4 rounded-xl glass-subtle text-sm font-medium">
                                                    {t('viewDetails')}
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </GlassCard>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
}
